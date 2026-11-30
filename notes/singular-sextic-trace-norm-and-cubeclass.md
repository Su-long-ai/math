# Trace and norm controls on the true singular elliptic sextic

These give new exact constraints for the rational \(b\ne0\)
chart of the [canonical elliptic normalization](singular-elliptic-sextic-canonical-normalization.md)
at nonzero true score. The polynomial in the affine centroid
has nonzero trace shift, its cubic cover of that centroid is
not geometrically cyclic, and the true score is in an
explicit rational cubeclass read from the normalization
coefficients. A geometric real algebraic example distinguishes
these rational statements from an impossibility for all
real charts. There is not yet an arithmetic bound for an
unrestricted list of all the resulting cubeclasses.

## 1. A shorter exact cubic-field model

As in the canonical chart, a common rational scaling
sets the coefficient of \(s^2\) in \(t\) to one. In (1) of
the linked note replace the order-two function \(X\) by its
trace-zero translate \(U=X-f/4\) over \(\mathbb Q(s)\).
Then
\[
 U^3=P(s)U+Q(s),\qquad
 P=p_1s+p_0,\quad Q=-\tfrac34s^2+q_1s+q_0 .
\]
The affine \(z\)-coordinate is of degree three over the same
base. Its trace-zero translate is \(\zeta=z+b^2s/4\).
It has the exact expression
\[
 \zeta=r U+A(U^2-2P/3),\qquad r=s+\Gamma,              \tag{1}
\]
where \(A\) is the canonical coefficient of \(X^2\) in \(z\),
and \(\Gamma=C+Af/2\) if \(C\) denotes the older coefficient
of \(X\) after removing the \(s\)-term. The shape follows by
collecting the coefficient of \(U\) and imposing trace zero.
For this cubic extension, Newton's identities give
\(\mathrm{Tr}(U^2)=2P,\ \mathrm{Tr}(U^3)=3Q,\
\mathrm{Tr}(U^4)=2P^2,\ \mathrm{Tr}(U^5)=5PQ,\
\mathrm{Tr}(U^6)=2P^3+3Q^2\).
Thus the two relevant coefficients of the actual
minimum equation \(\zeta^3+\mathcal P(s)\zeta-\mathcal N(s)=0\)
are
\[
 \begin{split}
 \mathcal P&=-P r^2-3A Q r-\tfrac13 A^2P^2,\\
 \mathcal N&=Q r^3+\tfrac23 AP^2r^2+A^2 P Qr+
                               A^3(Q^2-\tfrac2{27}P^3).
 \end{split}                                                   \tag{2}
\]
Both coefficients are polynomials in the actual \(s\).
In particular \(p_1=9A/4-3b/2=3\ell/4\).

On the original cubic score surface, writing \(T=s^2+cs+d\)
for the actual part of \(t=T+bz\) without \(z\), gives
\[
 \mathcal P=\tfrac{3b}{2}s(T-b^3s/8),\qquad
 \mathcal N=L-\tfrac34s(T-b^3s/4)^2
                                      -\tfrac{16-b^6}{64}s^3 . \tag{3}
\]
These exact expressions are on the genuine rational
function field (not on an independent cubic mod a prime).
Eliminating \(T\) from (3) yields the single compact
identity used for further coefficient comparisons:
\[
 s\mathcal N+\frac{\mathcal P^2}{3b^2}
       -\frac{b^2}{8}s^2\mathcal P
       +\frac{64-b^6}{256}s^4-Ls=0 .                         \tag{4}
\]

## 2. The exceptional centroid shift is arithmetically impossible

The coefficient \(A\) is nonzero in a real \(b\ne0\) chart.
If \(A=0\), (2) gives \(\mathcal P=-Pr^2,\ \mathcal N=Qr^3\).
Then the actual depressed image cubic would have a finite
point of multiplicity at least three at \(r=\zeta=0\),
which is ruled out in the
[double-point computation](singular-one-place-elliptic-degree-six.md#4-a-genuine-singular-noncube-score-example-and-the-other-chart)
for \(b\ne0,L\ne0\).
We also know \(b-3A=-(\ell+b)\ne0\) from the
[real hyperplane exclusion](singular-elliptic-sextic-canonical-normalization.md#2-an-exact-forbidden-real-hyperplane-when-b-is-nonzero).

Suppose now \(\Gamma=0\). Since \(\mathcal P(0)=0\),
(2) gives \(p_0=0\). Put \(p=p_1,\ \lambda=q_1,\ \omega=q_0\)
so \(P=ps,\ Q=-3s^2/4+\lambda s+\omega\).
The constant norm is \(L=A^3\omega^2\), so \(\omega\ne0\).
Comparing the \(s^3,s^2,s\) coefficients of \(\mathcal P\)
fixes \(p=9A/4-3b/2\),
\[
 d=-2A\omega/b,\qquad
 c=b^3/8-2A\lambda/b-2A^2p^2/(9b).
\]
After this substitution the \(s^4\) coefficient of
\(\mathcal N+\tfrac34s(T-b^3s/4)^2+
(16-b^6)s^3/64-L\), which is zero by (3), is
\[
 \frac{b-3A}{16b}
      (9A^3-21A^2b+15Ab^2-3b^3+16\lambda).
\]
The \(s\)-coefficient is
\(A^2\omega(2Ab^2\lambda+3\omega)/b^2\).
Their vanishing therefore forces
\[
 \lambda=3(b-3A)(b-A)^2/16,\quad
 \omega=-Ab^2(b-3A)(b-A)^2/8.
\]
In particular \(b-A\ne0\). The remaining \(s^2\)-coefficient
then factors as
\[
 -\frac{3}{256} A^2(b-3A)^2(b-A)^3
                              (3A^2+9Ab+4b^2).
\]
But \(A/b\in\mathbb Q\) cannot solve \(3x^2+9x+4=0\), whose
discriminant is \(33\). Thus **\(\Gamma\ne0\)** on every
rational genuine \(b\ne0\) chart.

It is precisely rationality, not a blanket real sign
obstruction, in this last step. At the geometric algebraic
value \(u=(-9-\sqrt{33})/6\), set \(A=ub\) and choose
\[
 b^6=\frac{64}{81u^6-18u^5-321u^4+388u^3-145u^2+14u+1}.
\]
The denominator reduces to \(-(1903u+1441)/3>0\).
With \(\Gamma=p_0=0\), the displayed \(\lambda,\omega,c,d\)
and \(L=A^3\omega^2\), the last \(s^3\) coefficient is also
zero; (2) and (3) agree. The completed-square normalized
cubic \(Y^2=-4U^3/3+4(pU+\lambda)^2/9+4\omega/3\) is
nonsingular. To check, scale \(U=b^2V\), divide the cubic
by \(b^6\), and reduce its discriminant modulo
\(3u^2+9u+4\); the remainder is
\(3528757u/6912+5636465/20736\ne0\).
The genuine normalized functions have pole orders \(3,5,6\),
and give a degree-six image by the prime-degree field
argument. This is an exact geometric family member over
the reals with algebraic coefficients, **not** a rational
curve over \(\mathbb Q\) or a witness of integer point mass.

## 3. The rational score and the cyclic special case

At \(s=0\), (3) has \(\mathcal P(0)=0,\ \mathcal N(0)=L\).
Since \(A\Gamma\ne0\), (2) gives
\[
 q_0=-\frac{p_0(3\Gamma^2+A^2p_0)}{9A\Gamma},
 \qquad
 L=-\frac{p_0(3\Gamma^2-A^2p_0)^3}{81 A\Gamma^2}.        \tag{5}
\]
In particular \(p_0(3\Gamma^2-A^2p_0)\ne0\).
Thus the true score, in \(\mathbb Q^*/\mathbb Q^{*3}\),
has class \([-p_0/(3 A\Gamma^2)]\). The original chart
scaling multiplies \(L\) by a rational cube, so this
is also the original score class. This is an actual
arithmetic label: if a short menu of these cubeclasses
were supplied after two actual source roots, the
nonzero binary cubic norm
\(f(z)-e j^3=\text{known nonzero integer}\), with
\(f(z)=z^3\) here and a cube-free representative \(e\),
would give divisor-many third source roots.
Use the
[uniform pure-cubic norm argument](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion),
then choose one target root and its remaining nonzero
binary score. For a fixed menu of size \(J\) this
would give \(M^\eta(1+J)n^3\), including the trivial
source cancellation locus. No such menu is inferred
from the existence of the normalization alone.

Finally, if the map \(s:E\to\mathbb P^1\) is geometrically
cyclic of degree three, its order-three deck action
fixes the sole pole \(O\). The elliptic curve then has
\(j=0\), and in a short equation over the algebraic
closure the order-three action has the form
\((U,Y)\mapsto(\zeta_3 U,Y)\) for an origin-preserving
choice of coordinates. The invariant function of pole
three is \(s=\alpha Y+\beta\), with \(\alpha\ne0\),
and any order-two function has form \(\gamma U+\delta\).
Its trace-zero translate therefore has minimum
equation \(U^3=Q(s)\) with \(P\equiv0\).
This contradicts \(p_0\ne0\) in (5) for
the rational \(b\ne0\) chart. Hence that chart is
**not geometrically cyclic over its actual centroid**;
this does not by itself forbid \(j=0\) for a noncyclic
projection, nor control the 2-division algebra.

[Exact regression](../experiments/singular_sextic_trace_norm_checks.py)
checks the base-field Newton trace identities, the
arithmetic \(\Gamma=0\) exclusion, the score class
factorization, and the real algebraic geometric holdout.
