# A09 — first quotient digit as a \(p^2\)-score refinement; square-modulus large sieve is two powers short

Status: **PROVED p-adic refinement identity / REJECTED square-modulus large-sieve route.**

Checkpoint 26 identifies the exact score-row lift with a two-digit polynomial
quotient.  The first digit admits an especially clean reformulation:
\[
(\text{score mod }p,\ \text{first lift digit})
\quad\Longleftrightarrow\quad
\text{score mod }p^2.
\]
This note derives the exact Fourier identity and audits the strongest square-
modulus large-sieve input.

## 1. First-digit coarse carry dominates the exact carry energy

For a chord \(c=(x,y)\), write
\[
S(c)=P(x)-P(y)=g(c)+p\,k(c),
\qquad0\le g(c)<p.
\]
Let
\[
k_0(c)=k(c)\pmod p.
\]
For a score row \(g\), write
\[
n_{g,j}
=
\#\{c:g(c)=g,\ k_0(c)=j\},
\qquad
N_g=\sum_jn_{g,j}.
\]

Define the first-digit row carry count
\[
C_g^{[1]}(\kappa)
=
\sum_j n_{g,j}n_{g,j+\kappa}.
\tag{1}
\]
The normalized coarse distribution is
\[
W_p^{[1]}(\kappa)
=
\frac1{n^2}
\sum_g\frac{C_g^{[1]}(\kappa)}{N_g}.
\tag{2}
\]

Every exact carry \(t=pK\) contributes to the unique class
\[
\kappa=K\pmod p.
\]
All coefficients are nonnegative.  Therefore grouping exact carries by their
first digit can only increase the squared energy:
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
\le
\sum_{\kappa\in\mathbf F_p}
W_p^{[1]}(\kappa)^2.
}
\tag{3}
\]
The \(\kappa=0\) class contains the second-digit residual and is to be refined
again, not discarded.

## 2. Row + first digit is exactly the score modulo \(p^2\)

Since
\[
S(c)=g+pk,
\]
the pair
\[
(g,k_0)
\]
is exactly the base-\(p\) expansion of
\[
S(c)\pmod{p^2}.
\tag{4}
\]
Thus the first polynomial-quotient digit is simply the refinement of the
physical chord score from modulo \(p\) to modulo \(p^2\).

For \(a\in\mathbf F_p\), define the row Fourier sum
\[
S_{g,a}
=
\sum_j n_{g,j}e_p(aj).
\tag{5}
\]
Then
\[
\widehat W_p^{[1]}(a)
=
\sum_\kappa W_p^{[1]}(\kappa)e_p(a\kappa)
=
\frac1{n^2}\sum_g\frac{|S_{g,a}|^2}{N_g}.
\tag{6}
\]

## 3. Exact \(p^2\)-grid formula

Put
\[
F_{p,c}
=
\sum_{x\in A}e_{p^2}(cP(x)).
\tag{7}
\]
Using
\[
1_{S\equiv g\ (p)}
=
\frac1p\sum_{b\bmod p}e_p(b(S-g))
\]
and
\[
e_p(ak_0)=e_{p^2}(a(S-g)),
\]
one gets
\[
\boxed{
S_{g,a}
=
\frac{e_{p^2}(-ag)}p
\sum_{b\bmod p}
e_p(-bg)\,
|F_{p,a+bp}|^2.
}
\tag{8}
\]
Hence Parseval in \(g\) gives
\[
\boxed{
\sum_g|S_{g,a}|^2
=
\frac1p
\sum_{b\bmod p}|F_{p,a+bp}|^4.
}
\tag{9}
\]

For \(a\ne0\), every numerator
\[
a+bp
\]
is coprime to \(p\), exactly the primitive numerator family in the square-
modulus large sieve.

## 4. The most optimistic reduction to a square-modulus large sieve

On the live rows \(N_g\ge2\), dropping the favorable reciprocal normalization
gives
\[
\widehat W_p^{[1]}(a)
\le
\frac1{n^2}
\sum_g|S_{g,a}|^2
=
\frac1{n^2p}
\sum_b|F_{p,a+bp}|^4.
\tag{10}
\]
By Jensen,
\[
\left(
\frac1p\sum_b|F_{p,a+bp}|^4
\right)^2
\le
\frac1p\sum_b|F_{p,a+bp}|^8.
\tag{11}
\]
Parseval in \(\kappa\) therefore yields
\[
\boxed{
\sum_\kappa W_p^{[1]}(\kappa)^2
\le
\frac1{n^4p^2}
\sum_{\substack{c\bmod p^2\\(c,p)=1}}
|F_{p,c}|^8
+\frac1p.
}
\tag{12}
\]

The harmless \(a=0\) contribution is the displayed \(1/p\).

## 5. The eighth power is itself a square-sieve linear form

Let
\[
\alpha_m
=
\#\{(x_1,x_2,x_3,x_4)\in A^4:
P(x_1)+P(x_2)+P(x_3)+P(x_4)=m\}.
\]
Then
\[
F_{p,c}^4
=
\sum_m\alpha_m e_{p^2}(cm),
\tag{13}
\]
and
\[
\boxed{
\sum_m|\alpha_m|^2
=
E_8(P,A),
}
\tag{14}
\]
the scalar four-versus-four eighth energy.

The support length in \(m\) is
\[
N\asymp_P M^3.
\]
For the genuine first-prime band
\[
p\asymp Q\asymp M\asymp n^2,
\]
this is exactly the square-modulus critical point
\[
\boxed{N\asymp Q^3.}
\tag{15}
\]

## 6. Even the conjecturally optimal square-modulus large sieve is insufficient

Zhao's conjectured optimal square-modulus large sieve at (15) would give
\[
\sum_{q\sim Q}
\sum_{\substack{c\bmod q^2\\(c,q)=1}}
\left|
\sum_m\alpha_m e_{q^2}(cm)
\right|^2
\ll
Q^{3+o(1)}
\sum_m|\alpha_m|^2.
\tag{16}
\]
Restricting \(q\) to the genuine first-prime band only helps.

Combining (12)--(16), and using
\[
n^4\asymp Q^2,\qquad p^2\asymp Q^2,
\]
would give at best
\[
\sum_{p\sim Q}
\sum_\kappa W_p^{[1]}(\kappa)^2
\ll
Q^{-1+o(1)}E_8(P,A)+O(1).
\tag{17}
\]

Even at the desired scalar eighth scale
\[
E_8(P,A)\asymp n^{5+o(1)}
=Q^{5/2+o(1)},
\]
the right side of (17) is
\[
\boxed{
n^{3+o(1)}.
}
\tag{18}
\]
The required colored endpoint is only
\[
n^{1+o(1)}.
\tag{19}
\]
Thus the route is short by **two full powers of \(n\)** even if Zhao's
optimal conjecture is granted.

## 7. Current 2026 square-modulus progress is weaker still

Baier's October 2026 improvement under Hooley's hypothesis \(R^*\) proves a
square-modulus large-sieve bound containing
\[
Q^{4/3}N^{2/3}.
\]
At
\[
N=Q^3
\]
this is
\[
Q^{10/3},
\]
an extra
\[
Q^{1/3}=n^{2/3}
\]
over the conjectured \(Q^3\) scale.

So this conditional improvement cannot repair the two-power deficit in
(18)--(19).  The best unconditional bounds are weaker again.

## 8. Consequence

The first-digit \(p^2\)-refinement is exact and useful conceptually, but a
black-box square-modulus large sieve applied after (10) loses too much
because the row covariance is a fourth-order object.

The following route is therefore rejected:

> refine the score to modulo \(p^2\), discard the reciprocal row geometry,
> and close the result with a square-modulus large sieve.

Any useful \(p^2\)-level theorem must preserve the row projection
\(1/N_g\) **before** the fourth-order squaring, or exploit extra physical
structure of the tiny rows.

## NEXT

1. Keep the \(p\)-adic digit martingale, but do not discard row normalization.
2. Search for conditional/weighted large sieves for fibres or projections
   rather than ordinary square-modulus large sieves.
3. Analyze the zero first-digit branch \(\kappa=0\) only after a theorem for
   the nonzero first digit is found; otherwise recursion alone gives no gain.
