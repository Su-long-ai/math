# A01 — same-level / same-first-prime collision reservoir and the A02 switching bridge

Status: **PROVED structural inverse.**  The final signed incidence bound
remains OPEN.

This note starts from the genuine fixed-ratio heavy family supplied by
the nested first-prime inverse.

Assume a fixed-ratio band has the counterexample strength
\[
|E|\ge n^{-3+\delta},
\qquad \delta>0.
\]
After the standard trimming, let \(Q\) be the retained marked
four-distinct record family.  Write \(m_t\) for its multiplicity on exact
nonzero scalar level \(t\).

The existing inverse gives
\[
\sum_t m_t=n^{4-o(1)},
\tag{1}
\]
and every retained level obeys
\[
m_t\ge n^{1+\delta/2-o(1)}.
\tag{2}
\]

Every record carries one genuine first prime
\[
p\asymp n^{2-o(1)}
\]
dividing its exact level \(t\), with all six original pair-score
differences units modulo \(p\).

## 1. Heavy mass forces a super-fifth-scale same-level collision reservoir

From (1)--(2),
\[
\sum_t m_t^2
\ge
\left(\min_t m_t\right)\sum_t m_t
=
\boxed{
n^{5+\delta/2-o(1)}.
}
\tag{3}
\]

For one fixed nonzero level
\[
|t|\ll_P M^3\asymp n^6.
\]
Every allowed first prime is \(n^{2-o(1)}\), so \(t\) has only
\(O_P(1)\) possible first-prime divisors in the selected fixed-ratio
interval.  Assign one such prime to every retained record and write
\(m_{t,p}\) for the resulting multiplicity.

Cauchy over the \(O_P(1)\) prime menu gives
\[
\sum_p m_{t,p}^2\gg_P m_t^2.
\]
Therefore
\[
\boxed{
\sum_{t,p}m_{t,p}^2
=
n^{5+\delta/2-o(1)}.
}
\tag{4}
\]

So the heavy branch contains a super-fifth-scale reservoir of ordered
pairs of marked records sharing both:

- the same exact scalar level \(t\);
- the same actual first prime \(p\).

This is stronger than merely pigeonholing one popular prime layer.

## 2. Shared roots cost only the fifth scale

Take two four-root records on the same exact level.  Suppose one root
position in the first record equals one root position in the second.
There are only \(16\) choices of the two positions.

After cancelling that common cubic value from the equality of the two
scalar levels, one obtains one signed cubic equation in the remaining six
root variables.  Choose any five of them freely.  The sixth must satisfy
\[
P(u)=C
\]
for a fixed integer \(C\), and a cubic has at most three integer roots.

Hence
\[
\boxed{
\#\{\text{same-level record pairs sharing any root}\}
\ll_P n^5.
}
\tag{5}
\]

The same-first-prime subfamily is smaller.  Since (4) exceeds the fifth
scale by a fixed power, after deleting (5) there remain
\[
\boxed{
n^{5+\delta/2-o(1)}
}
\tag{6}
\]
same-\((t,p)\) pairs using eight pairwise distinct actual roots.

Thus the surviving pair is a genuine root-pair rectangle diagonal:
\[
(U_0,V_0),\qquad(U_1,V_1),
\]
with all four pair vertices distinct in the required root positions.

## 3. The switching offset zero branch is also below the reservoir

Put
\[
T(U)=P(x)+P(w),\qquad T(V)=P(y)+P(z).
\]
For two diagonal records on the same level, define
\[
\Delta_{\rm sw}=T(U_1)-T(U_0)
               =T(V_1)-T(V_0).
\tag{7}
\]

If \(\Delta_{\rm sw}=0\), the two outer pair sums are equal and the two
inner pair sums are equal.

The repository's exact two-root sum fibre is \(M^{o(1)}\).  Thus the
number of ordered pair-vertices with equal exact \(T\)-value is
\(M^{o(1)}n^2\).  Applying this independently on the outer and inner
sides gives
\[
\boxed{
\#\{\Delta_{\rm sw}=0\}
\ll M^\eta n^4.
}
\tag{8}
\]
This is negligible relative to (6).

Hence one may retain
\[
\Delta_{\rm sw}\ne0.
\tag{9}
\]

## 4. The A01 cofactor determinants may be assumed strongly separated

Let
\[
\Omega_i
\]
be the A01 cofactor determinant of diagonal record \(i\).

The exact \((t,\Omega)\)-fibre is \(M^{o(1)}\).  Therefore, for any
\(K\ge1\), same-level record pairs with
\[
|\Omega_0-\Omega_1|\le K
\]
cost
\[
O(M^\eta K n^4),
\tag{10}
\]
and the same bound holds when
\[
\frac{\min(|\Omega_0|,|\Omega_1|)}
{\gcd(|\Omega_0|,|\Omega_1|)}
\le K.
\tag{11}
\]

Choose
\[
K=n^{1+\delta/4}.
\]
Both exceptional families are
\[
n^{5+\delta/4+o(1)}
=
o(n^{5+\delta/2}).
\]
Thus the reservoir (6) may be further trimmed so that
\[
\boxed{
|\Omega_0-\Omega_1|
>
n^{1+\delta/4-o(1)}
}
\tag{12}
\]
and
\[
\boxed{
\frac{\min(|\Omega_0|,|\Omega_1|)}
{\gcd(|\Omega_0|,|\Omega_1|)}
>
n^{1+\delta/4-o(1)}.
}
\tag{13}
\]

In particular the same-prime collision reservoir is not concentrated on
one or a small commensurable family of A01 slopes.

## 5. Absorb A02's fifth-scale denominator branch

In the pure-cubic normalized switching notation of A02, write
\[
t_{00}=t_{11}=t,
\]
\[
t_{10}=t+\Delta_{\rm sw},
\qquad
t_{01}=t-\Delta_{\rm sw},
\]
and let \(a,b,c,d\) be the ordinary/square-defect row and column
increments.

A02 proves
\[
6\Delta_\square R
=
abK(h,a,b)+2\Delta_{\rm sw}(a-b)+3cd,
\tag{14}
\]
with
\[
K(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
\]

It also proves that, on same-level pairs carrying a first prime in the
present range, the branch
\[
p\mid(a-b)
\]
has total size only
\[
M^\eta n^5.
\tag{15}
\]

Therefore (15) is negligible compared with (6).  On the surviving
same-\((t,p)\) collision reservoir,
\[
p\nmid a-b.
\tag{16}
\]

Since the same first prime satisfies \(p\mid t\), reducing (14) modulo
that actual prime gives
\[
\boxed{
\Delta_{\rm sw}
\equiv
\bigl(
6\Delta_\square R-abK(h,a,b)-3cd
\bigr)
\bigl(2(a-b)\bigr)^{-1}
\pmod p.
}
\tag{17}
\]

Thus A02's switching bridge is available on
\[
\boxed{
n^{5+\delta/2-o(1)}
}
\tag{18}
\]
genuine eight-root, same-level, same-first-prime collisions, not merely on
an abstract rectangle reservoir.

## 6. Current shape of the residual

After all fifth-scale and local determinant deletions, a hypothetical
fixed-ratio counterexample forces a super-fifth-scale family of pairs of
records with simultaneously:

1. the same exact nonzero scalar level \(t\);
2. the same genuine first prime \(p\mid t\);
3. eight distinct actual roots;
4. nonzero switching offset \(\Delta_{\rm sw}\);
5. \(p\nmid(a-b)\);
6. strongly separated / noncommensurate A01 determinants
   \(\Omega_0,\Omega_1\);
7. the modular switching formula (17).

This is now a genuinely cross-cell finite-field incidence problem.  All
single-record and single-cell concentration mechanisms have already been
removed.

## 7. Highest-value successor

The next target is to prove that the right side of (17) cannot support
the reservoir (18) once the achieved mixed resultants and the A01
determinants are both broad.

The correct next split is:

- **mixed-resultant zero / low-image branch:** attack algebraically with
  the existing resultant-incidence tools;
- **mixed-resultant broad branch:** apply a signed / large-sieve estimate
  modulo the actual common first prime \(p\), keeping
  \(\Delta_{\rm sw}\) and the separated A01 determinants until after the
  prime average.

A triangle inequality over resultant values would discard exactly the
new information and should not be used.
