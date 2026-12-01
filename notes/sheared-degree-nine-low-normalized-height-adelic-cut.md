# A genuine low-normalized-height cut for sheared degree-nine elliptic charts

Fix the constants in the physical bound and in the native-prime band
\(p\asymp M^{1/4}\). Consider two integral points of a *single* rational
noncube pure score curve of degree nine, with one geometric place over
infinity and genus-one normalization, in the pole pattern
\((\operatorname{pole}(s),\operatorname{pole}(z),\operatorname{pole}(t))=(6,8,9)\).
Assume that the physical \(s,z\) coordinates are \(p\)-units and the
two triples match coordinatewise modulo \(p^2\). The regular native
match is an instance of these hypotheses after its prescribed
permutation. This note allows the genuine non-even shear:
neither \(s,z\) nor the \(t\)-equation is assumed even.

There is an absolute sufficiently small \(\delta_0>0\) such that
under the explicit low-normalized-height condition below all these
matches cost \(O_\eta(M^\eta n^3)\) in the shared-curve application.
This does **not** assert that such a model can always be found.

## 1. Physical and normalized heights

Write \(X,Y,Z\) for the actual signed roots, \(s=X+Y,t=X-Y,z=Z\);
in particular all three new coordinates have absolute value \(O(M)\).
The sole place \(O\) over infinity on the normalization is rational.
Choose a short rational Weierstrass model
\[
 y^2=W(x)=x^3+A x+B,
\]
with \(x,y\) of pole orders 2 and 3 at \(O\). The height hypothesis
is that for some integer \(1\le g\ll M\), the coefficients of \(W\)
and of all six rational polynomials in
\[
 \tilde s=s/g=S_0(x)+S_1(x)y,\qquad
 \tilde z=z/g=Z_0(x)+Z_1(x)y,\qquad
 \tilde t=t/g=T_0(x)+T_1(x)y
\]
have reduced numerator and denominator at most \(H_0=M^{\delta_0}\)
in absolute value. Orders at \(O\) give
\[
 \deg S_0=3,\quad \deg S_1\le1,\quad
 \deg Z_0=4,\quad \deg Z_1\le2,\quad
 \deg T_0\le4,\quad \deg T_1=3 .
\]
The degree conditions refer to the true pullback functions, and the
constant \(g\) can be one. This is a hypothesis on a common scale
and a model, not on a selected partner.

Discard the bounded singular locus of the image curve temporarily.
A smooth rational affine point has a unique rational point above it
on the normalization. At every regular native prime considered here
both \(x,y\) are integral and \(g\) is a unit. Indeed choose
\(\delta_0<1/4\), so all coefficient denominators and all nonzero
leading coefficients above are \(p\)-units for large \(M\).
If \(v_p(x)<0\), then \(2v_p(y)=3v_p(x)\), and the strictly higher
pole orders in \(S_0,Z_0\) give
\[
 v_p(s)=v_p(g)+3v_p(x),\qquad
 v_p(z)=v_p(g)+4v_p(x).
\]
These cannot both be zero. Integrality of \(x\) implies integrality
of \(y\); the \(p\)-unit value of \(s\) then forces \(p\nmid g\).

A fixed polynomial-height integer \(D\) makes \(r=Dx\) integral
at all smooth actual points, and can be chosen prime to every
regular native prime in question. In fact
\[
       (s/g-S_0(x))^2-S_1(x)^2 W(x)=0                    \tag{1}
\]
has degree six with leading coefficient
\((\operatorname{lc}S_0)^2\), independent of \(s\). After division
by this coefficient the monic polynomial has coefficients whose
denominators divide a fixed product of \(g^2\), the coefficients'
denominators and a bounded power of the leading numerator.
Let this product be \(D\). Multiplying each term by the appropriate
power of \(D\) gives a monic integral polynomial for \(Dx\).
This construction is prime to \(p\) by the preceding unit check.
Cauchy's bound in (1) also shows that actual \(r\) is polynomial in
\(M\), with fixed exponent.

## 2. A high-degree genuine integer observation

The pullback of affine polynomials in \((\tilde s,\tilde z,\tilde t)\)
of degree at most \(m\) is a subspace \(A_m\subset L(9m O)\).
The image curve is the complete intersection of the cubic score
surface and its cubic section. Indeed by the
[one-place pole analysis](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md)
the latter has degree three, independent of the score cubic, and
their intersection has degree nine. The integral given curve already
uses degree nine, so the complete intersection has no other
components and has multiplicity one on its generic point. Being a
complete intersection it is unmixed, hence here equals the reduced
curve as a scheme. Scaling all three affine coordinates by \(g\)
does not affect this conclusion.

The Hilbert function of a complete intersection of degrees \(3,3\)
is, for \(m\ge6\),
\[
 \dim A_m=\binom{m+3}{3}-2\binom{m}{3}+\binom{m-3}{3}
           =9m-9.
\]
Riemann--Roch on the normalization gives
\(\dim L(9mO)=9m\). The even subspace of the latter, consisting
of polynomials in \(x\), has dimension \(\lfloor9m/2\rfloor+1\).
Thus some element of \(A_m\) in this subspace has degree
\(d\ge\lfloor9m/2\rfloor-9\) in \(x\). Notice it is a genuine
affine polynomial observation, not an estimate for \(t(x,-y)\).

Fix \(m=32\), so \(d\ge135\). There is such an observation
\(F\in\mathbb Z[S,Z,T]\), of degree at most \(m\), whose
integer coefficients are bounded by \(O(H_0^C)\) for an absolute
\(C\). To see this quantitatively, substitute the normalized
polynomials into the list of ambient monomials, reduce powers of
\(y^2\) using \(W\), and impose the vanishing of all odd
coefficients. This is a linear homogeneous system of fixed size
with entries of heights \(O(H_0^{C_1})\). A rational kernel basis
of integer vectors with heights \(O(H_0^{C_2})\) follows by
choosing a nonsingular pivot minor and clearing its determinant.
Some basis vector must give \(x\)-degree at least 135, since
otherwise their span could not. The coefficients of
\[
                     P_0(x)=F(\tilde s,\tilde z,\tilde t)
\]
have fixed-power height as well. All constants in this note may
be enlarged by fixed powers independent of \(M,g,L\).

Define a rational polynomial in the integer parameter \(r\) by
\[
                          P(r)=g^m P_0(r/D).
\]
For actual points its values are integral: an ambient monomial
of degree \(j\le m\) is multiplied by \(g^{m-j}\) after the
substitution. Its values satisfy
\[
                         |P(r)|\ll H_0^C M^m.             \tag{2}
\]
Also \(P\) has polynomial height in \(M\), and its leading
coefficient is \(p\)-unit for all the native primes under
consideration, because \(g,D\) are units and the nonzero
leading coefficient of \(P_0\) is low height. Shrink
\(\delta_0\) so that all these coefficient-height requirements
hold and \(w=m+C\delta_0<135/4\). Then
\[
                        (H_0^C M^m)^{1/d}\ll M^{w/d}
                              \ll p\,M^{-c}                 \tag{3}
\]
for some fixed \(c>0\). The condition is effective in principle
from the fixed linear-system sizes; no numerical \(\delta_0\)
is asserted.

## 3. Transport to \(r\), including the attached bad primes

There is an inverse presentation
\[
                x=F_1(\tilde s,\tilde z,\tilde t)/
                      F_2(\tilde s,\tilde z,\tilde t)
\]
of bounded degree and fixed-power \(H_0\)-height, with \(F_i\)
integer polynomials and \(F_2\) nonzero as a function. In
\(L((9m-2)O)\), each of the conditions
\[
                          f\in A_m,\qquad xf\in A_m
\]
has codimension at most nine, since inclusion and multiplication
by \(x\) map this space into \(L(9mO)\). Their intersection is
nonzero. A bounded-height choice of the two ambient expressions
follows from the same fixed-minor argument applied to the identity
\(xF_2-F_1=0\) after substitution. In particular \(F_2\) has at
most \(9m\) zeros on the affine normalization.

Take first a smooth source with nonzero \(F_2\) value. At a
native prime \(p\) not dividing the numerator of this value,
true coordinate congruence gives congruence of the two normalized
integer-polynomial evaluations modulo \(p^2\), since \(g\) is a
unit. The target denominator then is a unit too, and \(r\)
matches modulo \(p^2\). The
[two-endpoint spacing lemma](adelic-two-endpoint-polynomial-spacing.md)
on (2), with \(K\asymp M^{1/2}\), gives an exceptional menu of
\(O_\eta(M^\eta)\) possible \(r\)'s on the chart, independent
of the varying prime, one of which must be an endpoint whenever
there is such a match with unequal \(r\). Indeed by (3) its factor
\(1+H^{2/d}/K\) is bounded. Orient the other endpoint first, and
charge the prime only after both actual triples are fixed, using
any nonzero physical coordinate difference. Each \(r\) has at
most two preimages on the normalization. Equal \(r\) partners
also cost at most two per source and are charged by an actual
nonzero coordinate difference. Identical triples, when relevant,
are separate unmarked diagonal tuples, not freely chosen
prime-labelled matches.

At attached primes dividing the nonzero numerator of the source
\(F_2\) value there are only \(O(1)\) possible primes in the
native band, by polynomial height. For one such fixed \(p\),
equation (1) with the fixed source residue for \(s\) leaves at
most six residues for \(x\bmod p\), hence \(r\bmod p\),
even at a critical point: its degree-six leading coefficient is
a unit. The ordinary one-endpoint root-ball profiles for \(P\)
are enough. At finite primes dividing the leading denominator,
integrality requires closeness to some root at depth at least
\(-v_\ell(\operatorname{lc}P)/d\). Specify this root at each prime;
the combined integer progression has pitch
\(B\ge |\operatorname{lc}P|^{-1/d}\). At infinity (2) places
the parameter within \(O(|\operatorname{lc}P|^{-1/d}M^{w/d})\)
of some root, hence in an interval of length \(O(BM^{w/d})\).
The choice count for these profiles is \(M^{o(1)}\) (fixed
degree and polynomial height). The added residue at \(p\) is
coprime to \(B\), and (3) makes the length smaller than the
pitch \(pB\) for large \(M\). This gives \(M^{o(1)}\) partners
for each attached prime without a nonvanishing derivative.
Points where \(P(r)=0\) can also be set aside, at a bounded
cost.

If one endpoint is singular or a zero of \(F_2\), treat it as a
bounded chart menu and start from its other endpoint; if both
are such, the menu is bounded on the chart. The bounded list of
shared image curves through a nonexceptional first triple comes
from the
[one-place elliptic incidence argument](one-place-elliptic-triple-incidence.md).
If both first triples are in the incidence-exceptional locus, the
same \(O(n^2)\) source budget and elementary fixed-score
\(O_\eta(M^\eta n)\) partner budget in that argument already
give the target. When a match can be oriented so that its
chosen exceptional-menu orientation starts at an incidence-
exceptional triple, that orientation may likewise be paid by
the exceptional source budget. Otherwise choose one of the
boundedly many curves from the source before using any partner
menu above. Thus the absolute shared-curve six-root contribution
from this low-normalized-height condition is
\(O_\eta(M^\eta n^3)\).

The arbitrary-height genuine shear remains open in this note.
The gain comes from \(d/m>4\) for a bounded-height **integer
observation**; dimension alone does not uniformly remove the
coefficient-height cost in (2).

[Exact Hilbert, inversion and lift checks](../experiments/sheared_degree_nine_low_height_checks.py).
