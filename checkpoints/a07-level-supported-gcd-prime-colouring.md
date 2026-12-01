# Checkpoint: all shared factor primes are level primes

For the depressed cubic fixed level
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4)\ne0,
\]
the three A07 products
\[
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3)
\]
have factor pairs whose gcds all divide \(\tau\).

Thus for every prime \(p\nmid\tau\), in each product \(A,B,C\) the prime can occur on at most one side.  More generally the shared \(p\)-adic depth is at most \(v_p(\tau)\).

Equivalently, for each \(J\in\{A,B,C\}\),
\[
J=g_J^2a_Jb_J,\qquad
g_J\mid\tau,\qquad
\gcd(a_J,b_J)=1.
\]

This gives a level-supported gcd / unique-side prime colouring complementary to main's first-prime secant theorem, whose retained mark is a level prime \(p\mid\tau\) but a unit on all actual root differences.

Proof: notes/a07-level-supported-gcd-prime-colouring.md.
