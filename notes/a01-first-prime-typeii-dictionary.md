# A01 — exact first-prime Type-II dictionary and slope-determinant reduction

Status: **PROVED local structural theorem; unrestricted eighth moment remains OPEN.**

Let
\[
P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X],\qquad a\ne0,
\]
and let \(A\subset[1,M]\cap\mathbb Z\).  Consider an ordered four-distinct record
\[
r=(x,y,z,w)\in A^4
\]
with
\[
t=P(x)-P(y)-P(z)+P(w),\qquad h=x-y-z+w.
\]
Assume that a first-prime mark \(p\) has been supplied by the heavy-mass inverse, so
\[
p\mid t,
\]
and on the selected root set the residues \(P(u)\bmod p\) are injective.  For all sufficiently large first primes we may also assume \(p\nmid 6a\).

## 1. Exact Type-II coordinates

For an oriented pair \((u,v)\), \(u\ne v\), define its gap and cubic cofactor
\[
j=u-v,qquad
Q_P(u,v)=\frac{P(u)-P(v)}{u-v}
       =a(u^2+uv+v^2)+b(u+v)+c.
\]
For the two pairs \((x,y)\) and \((z,w)\), put
\[
j=x-y,\quad j'=z-w,\quad q=Q_P(x,y),\quad q'=Q_P(z,w).
\]
Then
\[
\boxed{t=jq-j'q',\qquad h=j-j'.}\tag{1}
\]

Thus the first-prime condition is the genuine Type-II congruence
\[
\boxed{jq\equiv j'q'\pmod p.}\tag{2}
\]
Because the selected \(P(A)\bmod p\) is injective and the four roots are distinct,
\[
p\nmid jqj'q'.
\tag{3}
\]
In particular all four Type-II coordinates are units modulo \(p\).

Write
\[
g\equiv jq\equiv j'q'\pmod p
\]
for the common nonzero pair-score residue.

## 2. The slope determinant

Define
\[
\Delta=jq'-j'q.
\]
There is an exact integer identity
\[
\boxed{
jj'\Delta
=
h(j+j')\,jq-j^2t
=
h(j+j')\,j'q'-j'^2t.
}\tag{4}
\]
Indeed, using \(j'q'=jq-t\),
\[
jj'\Delta=j^2(j'q')-j'^2(jq)
=(j^2-j'^2)jq-j^2t.
\]

Modulo the marked prime,
\[
\boxed{
jj'\Delta\equiv h(j+j')g\pmod p.
}\tag{5}
\]
Since \(jj'g\) is a unit,
\[
\boxed{
\Delta\equiv0\pmod p
\iff
h(j+j')\equiv0\pmod p.
}\tag{6}
\]

Equivalently, put \(r=j'/j\in\mathbb F_p^\times\).  Then
\[
\frac{\Delta}{g}
=
\frac{j}{j'}-\frac{j'}j
=
r^{-1}-r,
\tag{7}
\]
so a fixed nonzero normalized determinant \(\kappa=\Delta/g\) determines the projective gap ratio up to the two roots of
\[
\boxed{r^2+\kappa r-1=0.}\tag{8}
\]

This is the precise algebraic meaning of the proposed slope determinant: away from \(\Delta=0\), the pair of gap directions is a two-valued function of \((g,\Delta)\).

## 3. A bounded nondegenerate fibre

Fix exact integers \(t,H\), a good first prime \(p\mid t\), and residues
\[
g_0,\delta_0\in\mathbb F_p^\times.
\]
Count records satisfying
\[
h=H,\qquad jq\equiv g_0\pmod p,\qquad \Delta\equiv\delta_0\pmod p.
\]
Put
\[
C_p=1+\frac{2M}{p}.
\]
Then the number of such records is
\[
\boxed{O_P(C_p^2).}\tag{9}
\]

**Proof.**
By (7)--(8), \(r=j'/j\) has at most two possible residues.  Since \(\delta_0\ne0\), one has \(r\ne1\).  The exact relation \(j-j'=H\) therefore gives
\[
j(1-r)\equiv H\pmod p,
\]
so \(j\bmod p\) is fixed for each of the at most two values of \(r\).  There are \(O(C_p)\) possible integer gaps \(j\in[-M,M]\), and then \(j'=j-H\) is fixed.

For fixed \(j\), the congruence \(jq\equiv g_0\) fixes \(q\bmod p\).  Writing \(x=y+j\),
\[
Q_P(y+j,y)
=
3ay^2+(3aj+2b)y+(aj^2+bj+c),
\tag{10}
\]
a genuine quadratic modulo \(p\), so there are at most two residues \(y\bmod p\), hence \(O(C_p)\) possible integers \(y\in[1,M]\).  Once \(x,y,j,j'\) are fixed, the exact right pair score is
\[
P(z)-P(w)=P(x)-P(y)-t.
\]
With \(z=w+j'\), this is a nonconstant quadratic equation in the integer \(w\), hence has at most two integer solutions.  This proves (9).  Membership in \(A\) can only reduce the count.  ∎

Consequently the nondegenerate refinement obeys the local collision bound
\[
\sum_{g,\delta\ne0}
m_{p,t,H,g,\delta}^2
\ll_P C_p^2
\sum_{g,\delta\ne0}
m_{p,t,H,g,\delta}.
\tag{11}
\]
At fixed ratio, where \(p\asymp M/M^{o(1)}\), this loses only a subpower factor.

## 4. The \(p\mid h\) part of \(\Delta=0\) is an exceptional sum row

Suppose additionally \(p\mid h\).  Put
\[
s\equiv x+w\equiv y+z\pmod p.
\]
Using \(w=s-x\) and \(z=s-y\),
\[
P(x)+P(w)-P(y)-P(z)
\equiv
(x-y)(3as+2b)(x-z)
\pmod p.
\tag{12}
\]
The four selected roots are distinct modulo \(p\), so \(x-y\) and \(x-z\) are nonzero.  Since \(p\mid t\),
\[
\boxed{3as+2b\equiv0\pmod p.}\tag{13}
\]
Thus the entire \(p\mid h\) determinant-zero branch lies on one exceptional pair-sum residue.

This is a real algebraic restriction, not a generic large-sieve heuristic.

## 5. Heavy-level broadness removes the \(p\mid h\) determinant-zero branch

Let a trimmed marked scalar level \(t\) have multiplicities \(m_{t,H}\), total \(m_t\), and effective ordinary-defect support
\[
\mathsf H(t)=\frac{m_t^2}{\sum_Hm_{t,H}^2}.
\]
Let \(\mathcal P_t\) be the first-prime marks that can occur on this level.  Every such prime divides the same nonzero integer \(t\), so if the prime range is polynomially large, \(|\mathcal P_t|=O(1)\).

Set
\[
S_t=\{H:\ p\mid H\text{ for at least one }p\in\mathcal P_t\}.
\]
Since \(|H|\le2M\),
\[
|S_t|
\ll
\sum_{p\in\mathcal P_t}\left(1+\frac Mp\right).
\tag{14}
\]
Cauchy gives
\[
\sum_{H\in S_t}m_{t,H}
\le
m_t\sqrt{\frac{|S_t|}{\mathsf H(t)}}.
\tag{15}
\]

On the genuine heavy branch already proved in
`heavy-level-defect-resultant-dispersion.md`,
\[
\mathsf H(t)\ge n^{\delta/2-\varepsilon}.
\]
For a fixed-ratio band the first primes satisfy \(M/p=n^{o(1)}\), hence
\[
\sum_{H\in S_t}m_{t,H}
\le
m_t\,n^{-\delta/4+\varepsilon/2+o(1)}.
\tag{16}
\]
So the \(p\mid h\) part is negligible on every trimmed heavy level.

More generally, if \(\lambda\ge n^{-\sigma}\) and the one-prime inverse uses
\[
p\asymp \lambda^4n^2/D,\qquad D=n^{o(1)},\qquad M\asymp n^2,
\]
then \(|S_t|\le n^{4\sigma+o(1)}\), and (15) gives the relative bound
\[
n^{,2\sigma-\delta/4+\varepsilon/2+o(1)}.
\tag{17}
\]
Thus this branch is still negligible whenever \(\sigma<\delta/8\) with room in \(\varepsilon\); in particular the sample upper-band range \(\sigma\le\delta/16\) is safe.

## 6. What remains after this reduction

Combining (6) and (16), the determinant-zero records that can still matter satisfy
\[
\boxed{j+j'\equiv0\pmod p}
\tag{18}
\]
up to negligible heavy-level mass.  This is the **anti-parallel gap branch**.

Therefore A01 splits cleanly into:

1. **nonzero determinant:** use the bounded fibre (9) and seek cancellation / incidence saving across the broad \((t,h,g,\Delta)\) support;
2. **anti-parallel determinant zero:** analyze (18) separately, retaining the first-prime mark and all-crossing-unit conditions.

Broadness by itself does not remove (18), so claiming that every determinant-zero record is negligible would be false.  The next highest-value step is to attack (18) directly and, in parallel, test whether the nonzero-determinant fibre bound can be upgraded to an aggregate large-sieve estimate without taking absolute values over \(g\) or \(\Delta\).
