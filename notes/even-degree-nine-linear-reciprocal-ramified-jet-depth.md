# Ramified jet depth in the affine reciprocal chart

Under the hypotheses of the
[unique integral ramified reduction](even-degree-nine-linear-reciprocal-ramified-reduction.md),
all normalized deviations
\[
 a,\ b,\ k,\ h,\quad L_1=l-1,\quad Q_1=q-1,\quad M_1=K-2
\]
lie in \(p\mathbb Z_p\) for \(p>3\).
Write \(m\ge1\) for the minimum of their valuations; we work in
the mixed chart where \(a,b,k\ne0\), so the minimum is finite.
Write \(H=k(a/b)^2\) for the true score cubeclass representative.

**Depth consequence.** If \(v_p(L_1)=m\) and \(v_p(H)\not\equiv
0\bmod3\), then
\[
 v_p(a)=m,\qquad v_p(b),v_p(h),v_p(k)\ \ge\ 2m .
\]
Without either additional hypothesis one still has
\[
 v_p(b)\ge\lceil3m/2\rceil,\qquad
 v_p(a+b-2L_1)\ge2m,\qquad
 2v_p(L_1)+v_p(h)\ge\lceil7m/2\rceil.
\]

For the proof use \(f_i=[x^i](P-J^3+3Q^2J-2Q^3)\) with leading
coefficients already matched as in the
[affine normal form](even-degree-nine-linear-reciprocal-pure-axis.md).
The Jacobian in \(a,b,k\) of \(f_5,f_4,f_3\) at the unique
reduction has determinant a unit for \(p>3\).
The linear terms forced by these equations are
\[
 \begin{aligned}
 A_1&=h/6+L_1+Q_1/2+M_1/6,\\
 B_1&=-h/6+L_1-Q_1/2-M_1/6,\\
 C_1&=-h/4-L_1/2+Q_1/4-M_1/4 .
 \end{aligned}
\]
In particular \(a=A_1+O(p^{2m})\),
\(b=B_1+O(p^{2m})\), and \(k=C_1+O(p^{2m})\).
The exact identities \(A_1+B_1=2L_1\) and
\(C_1=Q_1-2L_1+3B_1/2\) will be used.
Here \(O(p^j)\) means an element of \(p^j\mathbb Z_p\).

Compute the second-order corrections to \(A_1,B_1,C_1\)
from the same invertible Jacobian. The actual \(a,b,k\)
agree with these second jets modulo \(p^{3m}\).
Because \(f_2,f_1\) have zero ordinary linear part at the reduction,
this error contributes only \(O(p^{4m})\) to either.
The [exact Taylor check](../experiments/even_degree_nine_linear_reciprocal_adic_jets.py)
then gives
\[
 \begin{aligned}
 f_2&=\tfrac94 B_1^2+3L_1^2(6L_1-3Q_1+h)+B_1U_2+O(p^{4m}),\\
 f_1&=9L_1^2h+B_1V_2+O(p^{4m}),
 \end{aligned}
\]
where \(U_2,V_2\) are homogeneous quadratics in the four free
deviations \(h,L_1,Q_1,M_1\), with \(p\)-integral coefficients.
Indeed the checker evaluates the required homogeneous jets, and
checks the displayed cubic identities modulo the linear form \(B_1\).
All denominators used are powers of 2 and 3.

First \(f_2=0\) implies \(2v_p(B_1)\ge3m\), hence
\(v_p(b)\ge\lceil3m/2\rceil\).
The linear identities then give the second general bound, and
\(f_1=0\) gives
\[
 2v_p(L_1)+v_p(h)\ \ge\ 2m+\min(v_p(B_1),\,2m),
\]
which proves the remaining general bound.

Now let \(v_p(L_1)=m\), so \(v_p(a)=m\).
Put \(B=v_p(b)\).
If \(B<2m\), then \(v_p(B_1)=B\) and \(f_1\) gives \(v_p(h)\ge B\).
In \(f_2\), replace \(B_1^2\) by \(b^2\) and replace
\(6L_1-3Q_1+h\) by \(h-3k\); the errors have valuation
at least \(2m+B\). Terms with \(h\) also have that valuation.
If \(v_p(k)\ge B\), then \(f_2=0\) forces
\(2B\ge2m+B\), impossible. If \(v_p(k)<B\), exactly the two
remaining possible lowest terms have valuations \(2B\)
and \(2m+v_p(k)\), respectively, with unit leading constants.
Thus \(2B=2m+v_p(k)\), which gives \(v_p(H)=0\), contrary to
the ramification condition. Thus \(B\ge2m\).
Now \(f_1=0\) gives \(v_p(h)\ge2m\). If \(v_p(k)<2m\),
the \(-9L_1^2k\) term would be uniquely lowest in \(f_2\),
again impossible. This proves the depth consequence.

This result concerns primes where the initial chart is integral
and \(h,k\) both reduce to zero, with the extra minimum condition
for the doubled valuations. It does not force that minimum in
arbitrary rational charts, nor estimate the full mixed stratum.
