# A01 — centered-residue energy audit and the weighted fixed-W gain

Status: **PROVED audit + weighted theorem.**  The modular residue
dispersion remains OPEN.

This note imports A03's latest third-scale fixed-centered-value theorem and
tests the most direct cross-prime residue-energy route.

Work on the nondegenerate same-level, same-first-prime colored switches.
Let
\[
T_p
\]
be the number of retained switch objects of color \(p\), and let
\[
T=\sum_pT_p.
\]
At fixed Fourier ratio the A02 per-prime transfer gives
\[
\boxed{
T\ge n^{5+\delta/2-o(1)}.
}
\tag{1}
\]
The first-prime interval has
\[
p\asymp n^{2-o(1)}
\]
and at most \(n^{2+o(1)}\) available colors.

A03's third-scale theorem gives, after the \(W=0\) and zero switching-offset
sectors are removed,
\[
\boxed{
N_{\rm same}(W)\ll M^\eta n^3
\qquad(W\ne0),
}
\tag{2}
\]
where \(N_{\rm same}(W)\) counts exact same-level switch objects before
color restriction.

## 1. What a direct residue-energy contradiction would need

Let
\[
N_{p,r}
=
\#\{\text{retained color-}p\text{ switches}:
W_\square\equiv r\pmod p\}.
\]
Define
\[
\mathcal E_{\rm res}
=
\sum_p\sum_{r\bmod p}N_{p,r}^2.
\tag{3}
\]

Cauchy inside every color and then across the prime colors gives
\[
\mathcal E_{\rm res}
\ge
\sum_p\frac{T_p^2}{p}
\gg
\frac{T^2}
{n^{2+o(1)}\,n^{2+o(1)}}.
\]
Therefore
\[
\boxed{
\mathcal E_{\rm res}
\ge
n^{6+\delta-o(1)}.
}
\tag{4}
\]

So a residue-energy proof must produce an upper strictly below the scale in
(4).

## 2. The exact-equal contribution already shows the present gap

Split the residue collision according to whether the two exact centered
integers are equal.

Let
\[
N_{p,W}
\]
be the exact colored multiplicity.  The exact-equal contribution is
\[
\mathcal E_{=}
=
\sum_p\sum_WN_{p,W}^2.
\]
Since one same-level switch has only \(O(1)\) first-range common prime
colors, (2) gives
\[
\mathcal E_{=}
\ll
\left(\max_W N_{\rm same}(W)\right)T
\ll
M^\eta n^3T.
\]
At the lower scale (1),
\[
\boxed{
\mathcal E_{=}
\ll
n^{8+\delta/2+o(1)}.
}
\tag{5}
\]

This is about two full powers above the lower target (4).
Thus the improved A03 exact-\(W\) theorem, despite gaining one full power
over the previous \(n^4\) fibre, is **not yet sufficient by itself** for
the modular collision argument.

A theorem of the rough form
\[
\max_{p,W}N_{p,W}
\ll
n^{1+\delta/2-o(1)}
\tag{6}
\]
would put the exact-equal term at the correct contradiction scale; an
\(n^{1+o(1)}\) per-color theorem would be more than enough.

This identifies the missing size precisely.

## 3. Unequal exact values are not automatically saved by large primes

For \(W\ne W'\), a first-range prime contributing to the same residue must
divide
\[
W-W'.
\]
Because the centered labels have polynomial height, one nonzero difference
has only \(O_P(1)\) prime divisors in the first range.

However this fact alone only bounds the number of **colors per fixed exact
pair**.  It does not stop different prime colors from using essentially
private pairs of exact values.  Summing the crude bound over all exact
pairs gives a \(T^2\)-scale estimate, far above (4).

This is the centered-label version of A08's private-row gluing obstruction:
bounded prime divisors do not create cancellation unless the same physical
objects or the same exact labels are reused across colors.

## 4. The real conditional normalization gives a stronger fixed-W theorem

The unweighted audit above is deliberately pessimistic.  The genuine
first-prime conditional walk carries positive base weights.

For one color \(p\), write the weight of a four-root output record \(r\) as
\[
\lambda_r\ge0.
\]
The exact first-prime construction gives
\[
\sum_r\lambda_r\le1,
\qquad
\boxed{\lambda_r\le n^{-2}.}
\tag{7}
\]

For two same-level records \(r_0,r_1\), A03's two-potential code is
\[
A(r)=\phi(x)+\phi(w),
\qquad
B(r)=\phi(y)+\phi(z),
\]
with
\[
\phi(u)=3au^2+2bu,
\]
and
\[
W_\square
=
-[A(r_1)-A(r_0)]
 [B(r_1)-B(r_0)].
\tag{8}
\]

Define the positive weighted exact-\(W\) collision mass
\[
\mu_p(W)
=
\sum_{\substack{r_0,r_1\text{ same exact level}\\
                 W_\square(r_0,r_1)=W}}
\lambda_{r_0}\lambda_{r_1}.
\tag{9}
\]

Assume \(W\ne0\).
There are only \(M^{o(1)}\) signed factorizations
\[
-W=\xi\zeta.
\]
Fix one factorization and one first record \(r_0\).
Then any partner must satisfy
\[
A(r_1)=A(r_0)+\xi,
\qquad
B(r_1)=B(r_0)+\zeta.
\tag{10}
\]
A03's two-potential theorem says every fixed \((A,B)\) code has only
\[
M^{o(1)}
\]
actual four-root lifts, without needing a scalar-level hypothesis.
The same-level and color-\(p\) restrictions only decrease this set.

Hence, for fixed \(r_0\) and fixed factorization, the total partner base
weight is at most
\[
M^\eta n^{-2}
\]
by (7).  Summing the divisor-many factorizations and then the first-record
weights gives

\[
\boxed{
\mu_p(W)
\ll
M^\eta n^{-2}
\qquad(W\ne0).
}
\tag{11}
\]

This is a normalized theorem, not merely a rescaling of (2).

## 5. Weighted exact-W energy

Let
\[
\mu_p^{\rm tot}=\sum_{W\ne0}\mu_p(W).
\]
From (11),
\[
\boxed{
\sum_{W\ne0}\mu_p(W)^2
\le
M^\eta n^{-2}\mu_p^{\rm tot}.
}
\tag{12}
\]

Thus the exact-centered coordinate of the genuine same-level conditional
collision measure has an \(n^{-2}\) atom bound in **every individual first
prime layer**.

This is the correct scale to carry into a signed modular large sieve.

The result also shows why the unweighted \(n^3\) fibre is not the right
quantity for the final Fourier argument: the first-prime row normalization
has already removed five powers of raw combinatorial multiplicity from a
fixed exact centered label.

## 6. Remaining modular obstruction

Equation (11) does **not** immediately imply the same \(n^{-2}\) bound for
one residue class modulo \(p\), because a residue class can contain many
different exact \(W\)'s.

The unequal-exact contribution is therefore the precise remaining object:
\[
\boxed{
\sum_{\substack{W\ne W'\\W\equiv W'\pmod p}}
\mu_p(W)\mu_p(W').
}
\tag{13}
\]

The next theorem should control (13) using physical reuse, not merely the
fact that \(p\mid W-W'\).  Available extra structure includes:

- the exact shared-weight switching factorization;
- the rich-star \((p,\Omega)\) code with fibre at most \(9\);
- the joint \((p,\Omega,D_{\rm sec})\) code with fibre at most \(24\);
- the fact that almost the entire first-prime interval is active on an
  upper heavy band;
- A03's two-potential code and A02's nonzero feature deletions.

A proof that treats the exact \(W\)'s as independently assigned to each
prime cannot close because of the A08 gluing obstruction.
