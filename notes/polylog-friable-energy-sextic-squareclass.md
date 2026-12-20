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
is polynomial-height. The fixed-polynomial proof alone gives no
uniform splitting field for a polynomial varying with the anchor.
The \(2\)-group case below does not require a fixed field.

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

## Varying tags with 2-group splitting fields

The point bound extends to squarefree \(f\in\mathbb Z[T]\) of
fixed degree \(d\ge5\) and coefficients of polynomial height
in \(H\), even chosen from the actual anchor, if its splitting
field \(K_0/\mathbb Q\) is a Galois \(2\)-extension. This means
its Galois group is a \(2\)-group, not just that \(d\) is a power
of two. The degree \([K_0:\mathbb Q]\le d!\) is bounded; the
field itself may vary. Take \(\Sigma\) to consist of the rational
primes dividing \(2s\,\mathrm{lc}(f)\operatorname{disc}(f)\),
where \(s\) is the actual twist parameter. Outside \(\Sigma\)
the splitting field is unramified and the twisted curve has
good reduction. All Jacobian \(2\)-torsion is rational over the
splitting field, since it is generated by differences of the
geometric branch points.

Here the uniform bound on the Kummer square-class space does
not require a uniform estimate for a varying class group.
Write \(D\) for the dimension of the space of square classes in
\(K_0^\times/K_0^{\times2}\) having even valuations outside the
places over \(\Sigma\). It is finite, by the unit/class group
sequence for each \(K_0\). Adjoin the square roots of this whole
space to obtain \(L/K_0\), of group \((\mathbb Z/2)^D\).
The space is Galois-stable over \(\mathbb Q\); thus \(L/\mathbb Q\)
is Galois with \(2\)-group \(G\), unramified outside \(\Sigma\)
by the local even-valuation criterion at the odd primes there.
The dimension of the Frattini quotient of \(G\) is at most
\(|\Sigma|+1\): its independent quadratic characters correspond
to rational square classes supported on \(\Sigma\), allowing a
sign. The Schreier generator bound for \(\operatorname{Gal}(L/K_0)\)
now gives \(D\le 1+[K_0:\mathbb Q]|\Sigma|\), with the trivial
group immediate. This bounds the Kummer rank by
\(O_d(1+|\Sigma|)\). The nonzero integer defining \(\Sigma\)
has polynomial height in \(H\), so
\(|\Sigma|=O(\log H/\log\log H)\). The same uniform rational-point
theorem therefore again gives \(H^{o(1)}\) completions per
actual anchor and label. Equation (1), including its small-menu
requirement, holds for these varying tags as well.

For an explicit varying choice, use the actual anchor root \(z\)
and set \(f_z(T)=T^8+2zT^4+4z^2+142\). This is 2-Eisenstein for
integer \(z\ge1\). Solving first for \(T^4\) gives
\(-z\pm\sqrt{-3z^2-142}\); adjoining \(i\) and fourth roots of
these two values gives a \(2\)-extension. The splitting fields
contain \(\mathbb Q(\sqrt{-3z^2-142})\), and these subfields do
not lie in one fixed number field as the integer parameter \(z\)
varies. Indeed \(3z^2+142\) has infinitely many prime divisors
of values (take \(z\) divisible by \(142\) and any putative
finite list and divide the value by \(142\)); outside \(2,3,71\)
each such prime has a simple root which can be lifted to give
valuation exactly one. Hence the rational square classes vary
infinitely often. On the same finite word \((7,5,3,1)\) one has
\(z=T=3\), \(f_3(3)=85^2\), so the homogeneous octic has
class \(1\). This is not an automatic class concentration in
the original count.
