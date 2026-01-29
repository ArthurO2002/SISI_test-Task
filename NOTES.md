## What did you prioritize? What part are you most proud of?
I prioritized getting the core matching logic right and making it work with messy, real-world filenames. I’m most proud of the flexible matching system.

## What did you intentionally leave out?

I left out:
Error handling for file rejections (oversized, wrong type)                                                                                                                                                                                     
Success feedback after upload                                                                                                                                                                                                                  
Loading state during matching calculation                                                                                                                                                                                                      
Accessibility (ARIA labels, keyboard navigation)                                                                                                                                                                                               
Student search on mapping step                                                                                                                                                                                                                 
File upload progress indicators                                                                                                                                                                                                                
Validation feedback for individual fields

## What would you improve with more time?
I would improve:
Name matching: Add fuzzy matching to handle typos and partial last name matches
implement virtual scrolling for 100+ files, debounce search input
Error handling: Distinguish network vs validation errors, show rejected file feedback, add retry logic
UX: Add success toast, loading spinner during matching, keyboard shortcuts, drag-to-reorder files

## What questions did you have, how did you resolve them, and why?
The main question was how strict matching should be. I chose a flexible approach after testing realistic filenames, since missing valid matches would be worse than asking users to confirm ambiguous ones.