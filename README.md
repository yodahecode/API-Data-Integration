# API-Data-Integration
Fetch and display posts using JSONPlaceholder REST API

I developed a responsive Posts Dashboard using HTML, CSS, and JavaScript to integrate with the JSONPlaceholder public Posts API.

My solution uses JavaScript's Fetch API with async/await to retrieve posts from the API. I separated the application into three files: HTML for the structure, CSS for styling, and JavaScript for functionality to keep the code organized, readable, and maintainable.

**Problem-Solving Approach:**

1. **API Integration:** I used the Fetch API to send a GET request to the JSONPlaceholder endpoint and retrieve all available posts.

2. **Loading State:** I implemented a loading indicator to inform users that data is being retrieved from the API.

3. **Error Handling:** I used try/catch/finally to handle request failures, check HTTP response status, display meaningful error messages, and ensure the loading indicator is hidden after the request completes.

4. **Dynamic Data Display:** After successfully retrieving the data, I used DOM manipulation to dynamically create individual post cards displaying each post's title, body, and post ID.

5. **Search Functionality:** As an additional feature, I implemented a search function that filters posts by title in real time using JavaScript's filter() and includes() methods.

6. **Responsive Design:** I used CSS Grid and media queries to make the dashboard responsive and user-friendly across different screen sizes.
   
##########################
**Challenges and Learnings:**

One important consideration was handling asynchronous API responses and ensuring the application displayed appropriate feedback during loading, successful requests, and failures. I used JavaScript's textContent and DOM creation methods to safely display API data.

Through this exercise, I strengthened my understanding of REST API integration, asynchronous JavaScript, Promises, error handling, DOM manipulation, and responsive frontend development.

Overall, my goal was to build a simple, clean, user-friendly application while following good coding practices and maintaining separation of concerns.
