# Primitive denominators of the true center quotient

This is an extremal **reduction**, plus absolute cuts once a denominator
or class list is supplied. It uses actual root pairs throughout.
It neither proves that the unfiltered scalar moment is small nor
turns a dominant-prime comparison into exact equality.

Let the actual input be \(\mathcal A\subset[1,M]\), \(n=|\mathcal A|\),
and let \(F\) be the polynomial-height primitive integral cubic on an
extremal record of the
[affine-family reduction](extremal-affine-long-primitive-reduction.md).
Write \(T=T_8(F,\mathcal A)\) and fix its record exponent
\(\epsilon>0\), so \(T\ge M^\epsilon n^5\). The true first block
is re-paired into two distinct oriented opposite-sign pairs, with
original gaps \(u_0,v_0\). For a fixed already-depressed monic cubic
on its original coordinates one may simply use \(u_0=u,v_0=v\).
In the moving-coefficient case, if
\(F(x)=a x^3+b x^2+\cdots\), denote \(D=3a\ne0\) and use
integer depressed coordinates \(X=Dx+b\). The true two depressed
centers are \(S_u^\#=D(x+x')+2b\) and \(S_v^\#\) similarly.
The two depressed gaps are \(D u_0,D v_0\), so the true center
quotient is
\[
 \Gamma=\frac{N_0}{D u_0v_0},\qquad
 N_0=u_0(S_u^\#)^2+v_0(S_v^\#)^2 .
\]
Use \(D=1\), \(S_i^\#=S_i\) when working directly with the
already-depressed fixed monic scale. The old large-score-gcd trim is
always applied in the **primitive original** \(F\)-scale, not to
the monic depressed scores, which may have a large common dilation.

## 1. Actual mixed gcd transfer

Let \(e'\) be a designated **different** opposite-sign chord
(disjoint slot positions), and let \(L(e')\) be any nonzero
polynomial-height integer assigned to that actual ordered pair
alone. It can depend on the fixed input and coefficients. It
cannot use an unexposed companion or the actual common subtotal.
For a genuine nonzero-score gap \(u_0\) on the other pair,
the tuples with
\[
               \gcd(|u_0|,|L(e')|)\ge G
\]
are power-small on the record inputs whenever \(G=M^\rho\)
for a fixed \(\rho>0\). No assumption that the coefficient
label itself is a true score or divides a score is needed.

Indeed write \(F_A(\alpha)=\sum_{x\in\mathcal A}e(\alpha F(x))\).
For each integer \(g\ge G\), define \(A_g\) as the phase sum
of actual nonzero-score pairs having \(g\mid x-y\), and \(B_g\)
as the phase sum of actual nonzero-score pairs having
\(L(e')\ne0\), \(g\mid L(e')\). Then \(A_g\) is real by reversal;
\(B_g\) need not be. The mixed tuple count is bounded by its
true divisor-weighted expansion
\[
 \sum_g\int |F_A|^4 A_g B_g
 \le \left(\sum_g\int |F_A|^4 |A_g|^2\right)^{1/2}
 \left(\sum_g\int |F_A|^4 |B_g|^2\right)^{1/2}.          \tag{1}
\]
The expression on the left is a nonnegative count, since its
expansion keeps four true chord variables and exact scalar
orthogonality. The same holds for the two square expressions,
using conjugation, not any sign assumption on \(B_g\).
For the first square every nonzero true gap divides its
primitive original scalar score. Thus \(A_g\) is a
nonnegative-coefficient subfamily of the true scalar-divisor
phase \(U_g\) in [the coarse reduction, equation (5)](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes).
The first factor squared is therefore
\(O(M^\eta(TG^{-\epsilon/6}+n^2\sqrt T))\).
For the second square each true exact tuple contributes only
divisor-many nonzero labels \(g\) of a fixed \(L(e')\).
So its bound is \(O(M^\eta T)\).
In particular (1) is
\(O(M^\eta(TG^{-\epsilon/12}+nT^{3/4}))\).
At the records both terms are power-small in \(T\) after choosing
the loss exponent suitably. This is valid for either named order
of two disjoint pairs. Two labels using the same actual chord
cannot be separated this way.

In using \(L=S_i^\#\), the exact zero-center row is removed first:
\(D(x+y)+2b=0\) has at most \(n\) actual pairs, hence at most
\(nT_6\ll M^\eta n^5=o(T)\) true tuples. The other zero labels
used below are removed explicitly or the cut is conditional on
their being nonzero. The argument does not assume positivity of
moving depressed roots or that their actual signs stay fixed.

## 2. Almost maximal denominator, in the original scale

Use the old long-gap and primitive-score trims and (1) on the
two crossed pairs with labels \(S_u^\#,S_v^\#\).
Outside a power-small exceptional mass,
\[
 |u_0|,|v_0|\ge M^{1-\rho},\qquad
 \gcd(u_0,v_0),\quad\gcd(u_0,S_v^\#),\quad\gcd(v_0,S_u^\#)
         \ < M^\rho .
\]
All gcds are taken positively. Set \(z=u_0v_0\),
\(g_0=\gcd(|z|,N_0)\), and
\(B_* = |z|/g_0\). Then
\[
 \begin{split}
 g_0&\le \gcd(u_0,v_0(S_v^\#)^2)\,
           \gcd(v_0,u_0(S_u^\#)^2)\\
     &\le \gcd(u_0,v_0)^2\,
            \gcd(u_0,S_v^\#)^2\,\gcd(v_0,S_u^\#)^2
       \le M^{6\rho},\\
 B_*&\ge M^{2-8\rho}.
 \end{split}
\]
Writing \(d_0=\gcd(|D|,N_0/g_0)\), the **full** reduced
denominator of \(\Gamma\) is
\[
        B=\frac{|D|}{d_0}B_*,\qquad d_0\mid |D|.           \tag{2}
\]
This uses \(\gcd(z/g_0,N_0/g_0)=1\).
In particular \(B_*\mid B\) and \(B\ge M^{2-8\rho}\), even for
polynomial-height coefficients moving with \(M\).
The high denominator is new here: a score gcd by itself would
not control \(\gcd(u_0,S_v^\#)\).

Any designated **external** actual positive linear center
\(H=cx+dy\) with fixed polynomial-height integer coefficients
\(c,d>0\) belongs to a chord disjoint from \(u_0,v_0\).
For any globally supplied nonzero integer polynomial \(L(H)\)
of bounded degree and polynomial height, the same transfer
gives \(\gcd(B_*,L(H))\le M^{2\rho}\) on the remaining branch
where \(L(H)\ne0\). The zero row is negligible: each of its
boundedly many exact centers has at most \(n\) true chord lifts.
The prescription can depend on the input and coefficients,
but it is **not** permitted to depend on the individual tuple
or a subtotal being summed over.

There is one useful separately verified subtotal variant. Let
\(d_F=V_{u,F}+V_{v,F}\) be the exact score in the primitive
original units and take any globally fixed nonzero integral
polynomial \(A(d_F)\). If \(g\mid u_0\) then
\(d_F\equiv V_{v,F}\pmod g\) identically, so one may use
the true single-pair label \(A(V_{v,F})\), and symmetrically
for \(v_0\). The finitely many possible zero-label scalar
scores have negligible pair mass (fixed nonzero scores have
divisor-many lifts, and exact zero itself has fifth scale).
Thus products of separately prescribed factors in \(d_F\)
and in \(H\) can also be used, after applying (1) to their
actual separate labels. This does **not** allow arbitrary
polynomials in \((d_F,H)\) inside the pair phase.

## 3. Denominator transversality against an actual external center

Let a fixed integral polynomial \(P(X,H)\) have positive degree \(j\)
in \(X\), with leading coefficient \(L(H)\ne0\) as above.
With \(\Gamma=A/B\) reduced one has
\[
  \operatorname{den}P(\Gamma,H)
       \ge \left(\frac{B}{\gcd(B,L(H))}\right)^j
       \ge \left(\frac{B_*}{\gcd(B_*,L(H))}\right)^j
       \ge M^{j(2-10\rho)} .                              \tag{3}
\]
At a prime \(p^b\parallel B\) with \(a=v_p(L(H))<b\),
the leading term of \(B^jP(A/B,H)\) has valuation \(a\),
while every other term has valuation at least \(b\), so
the denominator exponent is exactly \(jb-a\ge j(b-a)\).
Where \(a\ge b\), no denominator is claimed.
In the range where (3) is nontrivial this also proves the
evaluated polynomial is nonzero. In particular \(\Gamma-H\)
and \(\Gamma H\) cannot have small global denominators on
this branch, although they can reduce to any forced local
congruence at an independent prime. The bound is not a
lower bound on their *real* size.

Here is the unequal-degree quotient calculation. Let the two integral polynomials \(P_1,P_2\)
have degrees \(j_1>j_2\) in \(X\) and nonzero external leading
coefficients \(L_1(H),L_2(H)\). Then
\[
 \operatorname{den}\frac{P_1(\Gamma,H)}{P_2(\Gamma,H)}
       \ge \left(\frac{B}{\gcd(B,L_1(H)L_2(H))}\right)^{j_1-j_2}.
]
Indeed at a prime with \(v_p(L_1)+v_p(L_2)<b\), both leading
terms dominate individually, and the denominator exponent of
the ratio is
\((j_1-j_2)b-v_p(L_1)+v_p(L_2)\), at least
\((j_1-j_2)(b-v_p(L_1)-v_p(L_2))\).
All other primes contribute zero to the asserted lower.
By (1) on both prescribed leading coefficients and
\(B_*\mid B\), this is \(M^{(j_1-j_2)(2-12\rho)}\)
on the trimmed branch. If \(j_1<j_2\), reversing the ratio
instead forces a large **numerator**, not a large denominator
of the original ratio. Equal degrees have no such conclusion.

## 4. Supplied denominator sets or rational carriers have small mass

For any fixed exact denominator \(B\), choose
\(g_0\le M^{6\rho}\) and a divisor \(d_0\) of the fixed
\(|D|\), then recover \(|u_0v_0|=B g_0 d_0/|D|\) from
(2). The signed divisor choices determine \((u_0,v_0)\).
Both actual pairs have at most \(n\) lifts at a supplied
gap; the other exact-score block has at most
\(M^\eta n^2\) lifts. Thus each supplied denominator costs
\(O(M^{6\rho+\eta}n^4)\), and a list of \(J\) denominators
costs that times \(J\).

The same conclusion is valid for a list of at most \(J\)
denominators supplied at each exact \(d\), or for a list
supplied after the **entire actual outer block** is exposed.
For either form of adaptivity, choose the outer block first
in at most \(n^4\) ways. This determines the exact \(d\)
before choosing the inner gaps from that list.
In the depressed variables the known score and both actual
gaps fix a genuine binary quadratic norm of the centers.
A nonzero target gives divisor-many actual lifts. On the
exact zero-norm branch choose one actual chord first:
the other nonzero gap-center-square product is specified
and has divisor-many lifts. Thus after deleting the already
treated zero centers the full resonance costs fourth scale,
as in the
[normalized-resultant note](normalized-resultant-profile-and-signed-mean.md#1-fourth-scale-without-fixing-the-rest-of-the-resultant).
Off resonance each prescribed \((d,B)\) has
\(O(M^{6\rho+\eta})\) actual first-block lifts. This proves
\(O(M^{6\rho+\eta}Jn^4)\) for either list convention,
with no dependence on the unexposed first block.

In particular a rational arithmetic progression or fixed-rank
GAP with a polynomial-height **common denominator** contributes
only \(O(M^{6\rho+\eta}n^4)\), since all its reduced denominators
divide that one known integer. Its length is irrelevant.
The same is true after giving one such carrier at each exact
\(d\). This is a denominator obstruction to a finite-complexity
rational carrier, not a theorem that high scalar moment
concentrates \(\Gamma\) in such a carrier. For example the
mass on levels supporting at most \(J\) actual distinct
denominators is at most \(O(M^{6\rho+\eta}J n^4)\) off
resonance, so the residual must have many genuinely different
denominators if \(T\) is large.
