from playwright.sync_api import Page, expect

def test_asiaporter_website(page: Page):
    """
    This test verifies that the Asiaporter website is rendered correctly.
    """
    # 1. Arrange: Go to the Asiaporter homepage.
    page.goto("http://localhost:3000")

    # 2. Assert: Confirm the homepage is rendered correctly.
    expect(page).to_have_title("Asiaporter - Your Sourcing Partner in China")

    # 3. Screenshot: Capture the homepage.
    page.screenshot(path="jules-scratch/verification/homepage.png")

    # 4. Act: Navigate to the About Us page.
    page.locator("nav").get_by_role("link", name="About Us").click()

    # 5. Assert: Confirm the About Us page is rendered correctly.
    expect(page).to_have_url("http://localhost:3000/about")

    # 6. Screenshot: Capture the About Us page.
    page.screenshot(path="jules-scratch/verification/about-us.png")

    # 7. Act: Navigate to the Services page.
    page.locator("nav").get_by_role("link", name="Services").click()

    # 8. Assert: Confirm the Services page is rendered correctly.
    expect(page).to_have_url("http://localhost:3000/services")

    # 9. Screenshot: Capture the Services page.
    page.screenshot(path="jules-scratch/verification/services.png")

    # 10. Act: Navigate to the Blog page.
    page.locator("nav").get_by_role("link", name="Blog").click()

    # 11. Assert: Confirm the Blog page is rendered correctly.
    expect(page).to_have_url("http://localhost:3000/blog")

    # 12. Screenshot: Capture the Blog page.
    page.screenshot(path="jules-scratch/verification/blog.png")

    # 13. Act: Navigate to the Contact Us page.
    page.locator("nav").get_by_role("link", name="Contact Us").click()

    # 14. Assert: Confirm the Contact Us page is rendered correctly.
    expect(page).to_have_url("http://localhost:3000/contact")

    # 15. Screenshot: Capture the Contact Us page.
    page.screenshot(path="jules-scratch/verification/contact-us.png")
