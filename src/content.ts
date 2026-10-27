export const chapters = ['The beginning', 'Our business', 'Production cost', 'Cost analysis', 'Workers & time', 'Time analysis', 'The decision', 'Budget challenge', 'Our recommendation', 'Reflection'];
export const directRows = [20, 40, 60, 80, 100, 150];
export const inverseRows = [2, 4, 6, 8, 12];
export const peso = (value: number) => `₱${value.toLocaleString('en-PH', { maximumFractionDigits: 2 })}`;
export const recommendation = 'Based on our mathematical analysis, we recommend Plan B if the order must be completed quickly and the business can support the additional workers. Otherwise, Plan A is safer when labor cost, workspace, and budget are more important.';
export const directAnswers = [
  ['Is this a direct variation? Why?', 'Yes. Total production cost y = 50x, so y/x = 50 for every positive number of cookies. The cost per cookie stays constant.'],
  ['What happens when production increases?', 'The total cost increases proportionally. Twice as many cookies require twice the production budget.'],
  ['How much do 150 cookies cost?', 'y = 50(150) = ₱7,500. This is production cost, not selling price or profit.'],
  ['What if the order doubles?', '150 → 300 cookies: y = 50(300) = ₱15,000. The added production cost is ₱7,500.'],
  ['Should we automatically accept the doubled order?', 'No. First confirm the ₱15,000 production budget, ingredient supply, labor, equipment, preparation time, deadline, and a selling price that covers all expenses and leaves profit. A bigger order is not automatically a better business decision.'],
];
export const inverseAnswers = [
  ['Is this an inverse variation? Why?', 'Yes. The product wt stays at 24 worker-hours, so t = 24/w. This assumes the same amount of preparation work and equal worker productivity.'],
  ['What happens when more workers are added?', 'Preparation time decreases. Doubling the workers halves the time in this model.'],
  ['How long will 8 workers take?', 't = 24/8 = 3 hours. Eight workers take half the time of four workers.'],
  ['What if the number of workers is reduced?', 'Preparation takes longer. Reducing the team from 4 to 2 workers increases the time from 6 to 12 hours.'],
  ['Do more workers always mean the best plan?', 'No. Labor costs, available budget, workspace, equipment, and coordination can limit a larger team. The fastest plan may not be the most practical.'],
];
export const reflections = [
  ['What did we learn about Direct Variation?', 'When the cost per cookie is constant, the total production cost grows in the same proportion as the number of cookies. We can model this with y = 50x.'],
  ['What did we learn about Inverse Variation?', 'For a fixed preparation task, adding equally productive workers reduces the time so that workers × hours stays constant: wt = 24.'],
  ['How did mathematics help us make a business decision?', 'It let us calculate ₱6,000 for 120 cookies, compare 6 hours with 3 hours, and see that a budget used entirely for production cannot also cover other expenses.'],
  ['What was the most challenging part of the task?', 'Our model reflection: balancing a mathematically faster plan with practical limits, especially when worker wages and the deadline are not given. Edit this answer to reflect your group’s actual experience.'],
  ['If we were real business owners, what would we do differently?', 'We would get actual ingredient, packaging, delivery, and wage quotes; test preparation time; set a profitable selling price; confirm our deadline and equipment capacity; and keep an emergency reserve before accepting the order.'],
];
