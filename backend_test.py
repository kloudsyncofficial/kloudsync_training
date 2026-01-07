import requests
import sys
from datetime import datetime
import json

class KloudSyncAPITester:
    def __init__(self, base_url="https://dora-design-webapp.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"Response Status: {response.status_code}")
            print(f"Response Headers: {dict(response.headers)}")
            
            try:
                response_json = response.json()
                print(f"Response Body: {json.dumps(response_json, indent=2)}")
            except:
                print(f"Response Text: {response.text}")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                return True, response_json if 'response_json' in locals() else {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test GET /api/"""
        return self.run_test("Root Endpoint", "GET", "api/", 200)

    def test_contact_form_submission(self):
        """Test POST /api/contact with valid data"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "company": "Test Company",
            "course_interest": "DevOps (A-Z)",
            "message": "I am interested in DevOps training"
        }
        return self.run_test("Contact Form Submission", "POST", "api/contact", 200, contact_data)

    def test_get_contact_forms(self):
        """Test GET /api/contact"""
        return self.run_test("Get Contact Forms", "GET", "api/contact", 200)

    def test_contact_form_validation(self):
        """Test POST /api/contact with missing required fields"""
        invalid_data = {
            "name": "Test User"
            # Missing email and message (required fields)
        }
        success, _ = self.run_test("Contact Form Validation (Missing Fields)", "POST", "api/contact", 422, invalid_data)
        return success

    def test_contact_form_invalid_email(self):
        """Test POST /api/contact with invalid email"""
        invalid_data = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        success, _ = self.run_test("Contact Form Validation (Invalid Email)", "POST", "api/contact", 422, invalid_data)
        return success

def main():
    print("🚀 Starting KLOUDSYNC Backend API Tests")
    print("=" * 50)
    
    tester = KloudSyncAPITester()
    
    # Test 1: Root endpoint
    print("\n📍 Testing Root Endpoint")
    tester.test_root_endpoint()
    
    # Test 2: Contact form submission with valid data
    print("\n📍 Testing Contact Form Submission")
    tester.test_contact_form_submission()
    
    # Test 3: Get contact forms
    print("\n📍 Testing Get Contact Forms")
    tester.test_get_contact_forms()
    
    # Test 4: Contact form validation - missing fields
    print("\n📍 Testing Contact Form Validation (Missing Fields)")
    tester.test_contact_form_validation()
    
    # Test 5: Contact form validation - invalid email
    print("\n📍 Testing Contact Form Validation (Invalid Email)")
    tester.test_contact_form_invalid_email()
    
    # Print final results
    print("\n" + "=" * 50)
    print("📊 FINAL TEST RESULTS")
    print("=" * 50)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    
    if tester.failed_tests:
        print("\n❌ FAILED TESTS:")
        for failed_test in tester.failed_tests:
            print(f"  - {failed_test}")
    
    if tester.tests_passed == tester.tests_run:
        print("\n🎉 ALL TESTS PASSED!")
        return 0
    else:
        print(f"\n⚠️  {tester.tests_run - tester.tests_passed} TESTS FAILED")
        return 1

if __name__ == "__main__":
    sys.exit(main())