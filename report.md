## What challenges did you face during the refactor?
Module pattern being relatively similar to procedural, at least on this scope, the only changes were to rewrite the variables as they were now inside one scope (```item``` instead of ```shoppingCart.items``` for example) and call the function at the end to fully export the methods (functions) and use them.


## How did using a design pattern improve the code?
Keeping everthing together using the module pattern helped make the code structured and well organized. On top of that, encapsulation made the sensitive variables such as items and totalPrice hidden, with only the methods (functions) available to use.

## When would you choose a design pattern over procedural code?
On big projects or codes that need clarity and modularity.