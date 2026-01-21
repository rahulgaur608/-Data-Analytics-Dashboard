
from playwright.sync_api import sync_playwright

def verify_dashboard():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            page.goto("http://localhost:5173")
            # Wait for dashboard to load (KPI cards should appear)
            page.wait_for_selector(".kpi-grid")
            page.screenshot(path="verification/dashboard.png")
            print("Dashboard screenshot taken.")

            # Click Analytics tab
            page.click("text=Analytics")
            # Wait for analytics view
            page.wait_for_selector(".analytics-view")
            page.screenshot(path="verification/analytics.png")
            print("Analytics screenshot taken.")

            # Click Reports tab
            page.click("text=Reports")
            # Wait for reports view
            page.wait_for_selector(".reports-view")
            page.screenshot(path="verification/reports.png")
            print("Reports screenshot taken.")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_dashboard()
