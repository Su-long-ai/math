# A fixed sextic square class of the real equal-gap word

20 December 2026 UTC. **An unconditional upper bound for a
prescribed square-class sector, not the S01 main estimate.**

Let \(A\subset[1,H]\) be an actual stock of \(y\)-smooth positive
integers, with \(y\le C(\log V)^{3/2}\) frozen and \(V^c\le H\le V\)
for fixed \(C,c>0\). Consider the literal words
\[
 (x,x-h,z,z-h)\in A^4,\qquad
 h\ne0,\quad x\ne z,\quad \gcd(xz,(x-h)(z-h))=1 .
\]
Restricting to the positive orientation only decreases the count. Define the two true readings
\[
 U=2x-h=x+(x-h),\qquad V_0=2z-h=z+(z-h),
 \qquad F(U,V_0)=U^6+2U^2V_0^4+94V_0^6 .
\]
Both \(U,V_0\) are positive. For each actual anchor \((z,z-h)\)
prescribe a menu of at most \(K\) positive squarefree integers
\(\ell\), independently of the still unknown \(x\). The number of
words with \(F(U,V_0)=\ell n^2\) for a menu label is
\[
                         \ll K\,|A|^2 H^{o(1)}.                 \tag{1}
\]
Since \(|A|\ll H^{1/3+o(1)}\) by the usual frozen smooth-number
count, \(K\le H^{1/12-\varepsilon}\) gives a fixed power saving
below \(H^{3/4}\) for this sector. No smoothness of \(\ell\) or
\(n\) is assumed. A label must satisfy \(\ell\ll H^6\) if it
occurs, because \(F>0\).

## The uniform point bound

For a fixed squarefree polynomial \(f\in\mathbb Q[T]\) (meaning
no multiple roots) of degree at least five, let \(C_s\) be the
smooth projective model of \(Y^2=s f(T)\), with \(s\) a nonzero
integer. Its genus is \(g=\lfloor(\deg f-1)/2\rfloor\ge2\).
The following bound is uniform over the twists:
\[
                \#C_s(\mathbb Q)
                     \le \exp\big(O_f(1+\omega(|s|))\big).       \tag{2}
\]
Indeed, the hyperelliptic involution acts on the Jacobian as
\([-1]\): the divisors \(P+\iota(P)\) all lie in the degree-two
pencil. Thus twisting does not change the Galois action on the
Jacobian's \(2\)-torsion. Fix a number field \(K_0\) splitting
the \(2\)-torsion of the original Jacobian. It works for every
twist, not just one label or one anchor.

Over \(K_0\), the twists have good reduction outside a fixed
finite set containing places over \(2\) and all bad places of the
original Jacobian, together with places over primes dividing \(s\).
At the other places this is an unramified twist of good reduction.
Denote the enlarged set by \(\Sigma\). At every finite place
outside \(\Sigma\), a point extends to the good model by
properness and its multiplication-by-two preimage is finite
étale, so its Kummer class is unramified. The Kummer injection
therefore bounds the dimension of \(J_s(K_0)/2J_s(K_0)\) by
\(2g\) times the dimension of the square classes with even
valuations outside \(\Sigma\). The \(\Sigma\)-unit/class group
sequence bounds this dimension by \(O_{K_0}(1+|\Sigma|)\):
the class group of the localized ring is a quotient of the
fixed finite class group of \(K_0\). As
\(|\Sigma|=O_{f}(1+\omega(|s|))\), this bounds the rank of
\(J_s(\mathbb Q)\) by the same order. Apply
[Dimitrov, Gao and Habegger, Theorem 1.1](https://arxiv.org/pdf/2001.10276)
with \(g\) fixed and number-field degree \(1\); its bound is a
fixed constant to the power \(1+\operatorname{rank}J_s(\mathbb Q)\).
This proves (2).

In the explicit sextic, fix the actual anchor roots, hence \(h\)
and \(V_0\), and fix \(\ell\). The map
\[
 T=U/V_0,\qquad Y=\ell n/V_0^3,\qquad
 Y^2=\ell (T^6+2T^2+94)
\]
uses one fixed \(f\) and \(s=\ell\). Its genus-two model also has
elliptic quotients given by \((T^2,Y)\) and
\((T^{-2},Y/T^3)\); the rank proof above does not require this
splitting. Equation (2) is \(H^{o(1)}\) since \(\ell\ll H^6\).
The value \(x=(V_0T+h)/2\) recovers the original root; positive
integral stock membership and strictness only reduce this count.
Summing the actual anchors and their menus proves (1).

The same argument works for each fixed squarefree \(f\) of degree
\(d\ge5\) and its homogeneous tag \(V_0^d f(U/V_0)\). If the
tag is \(\ell n^2\ne0\), use \(Y=\ell n/V_0^{\lfloor d/2\rfloor}\).
The twist parameter is \(\ell\) for even \(d\) and \(\ell V_0\)
for odd \(d\). In the odd case \(V_0\) is already fixed by the
actual anchor, so it adds no menu factor. Either twist parameter
is polynomial-height. The fixed polynomial (or a fixed finite
family) is essential: this proof gives no uniform splitting field
or bad-place bound for an arbitrary polynomial varying with the
anchor.

## Scope

As a finite check, \((x,x-h,z,z-h)=(7,5,3,1)\) has \(h=2\)
and cross-shore gcd \(\gcd(21,5)=1\). It gives \(U=12,V_0=4\)
and \(f(3)=29^2\); thus \(\ell=1\) occurs with \(n=1856\).
The equally literal \((11,10,3,2)\) has \(h=1\) and
\(\gcd(33,20)=1\), but its \(F=87786121\) lies strictly between
\(9369^2\) and \(9370^2\), so \(\ell=1\) is not automatic.
These checks do not assert asymptotic coverage.

This is not the factor-of-degree-two resultant mechanism in
[the earlier square-class note](polylog-friable-energy-affine-squareclasses.md):
the new tag has six simple geometric branch values and its
irreducible sextic has no odd quadratic or pair of linear
factors over \(\mathbb Q\). It also does not constrain the old
quadratic radius to lie in a prescribed menu. Nothing in (1)
forces general strict words into a small sextic class menu.
