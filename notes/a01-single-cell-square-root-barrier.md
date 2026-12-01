# A01 — supercritical global energy forces one fixed-level, one-prime row set above the square-root threshold

Status: **PROVED reduction.**  This converts the normalized global endpoint into a single finite-field fixed-level problem at one genuine first prime.

Let
\[
W_p(t)
=
\frac1{n^2}\sum_g\frac{C_{p,g}(t)}{N_{p,g}}
\]
be the genuine positive first-prime conditional mass in nonzero exact cell \((p,t)\).

Assume the fixed-ratio inverse forces
\[
\sum_{p,t}W_p(t)^2
\ge
n^{1+\delta/2-o(1)}.
\tag{1}
\]

## 1. Total \(L^1\) mass over all cells

For every prime,
\[
\sum_{t\ne0}W_p(t)\le1.
\]
There are
\[
n^{2-o(1)}
\]
usable first primes.  Hence
\[
\boxed{
\sum_{p,t\ne0}W_p(t)
\le
n^{2+o(1)}.
}
\tag{2}
\]

Since the masses are nonnegative,
\[
\sum_{p,t}W_p(t)^2
\le
\left(\max_{p,t}W_p(t)\right)
\sum_{p,t}W_p(t).
\]
Combining (1)--(2),
\[
\boxed{
\max_{p,t\ne0}W_p(t)
\ge
n^{-1+\delta/2-o(1)}.
}
\tag{3}
\]

Thus one exact nonzero scalar level \(t\) and one genuine first prime \(p\mid t\) carry a supercritical normalized cell.

## 2. The cell contains superlinearly many active score rows

Fix a cell attaining (3).  Let
\[
\mathcal G_{p,t}
=
\{g:C_{p,g}(t)>0\}
\]
be its active score-residue rows.

Exact nonzero cubic-difference multiplicity gives
\[
C_{p,g}(t)\le D N_{p,g},
\qquad
D=M^{o(1)}.
\]
Therefore
\[
W_p(t)
\le
\frac{D}{n^2}|\mathcal G_{p,t}|.
\]
Using (3),
\[
\boxed{
|\mathcal G_{p,t}|
\ge
n^{1+\delta/2-o(1)}.
}
\tag{4}
\]

For each active \(g\), choose one actual retained output record
\[
r_g=(x_g,y_g,z_g,w_g)
\]
with
\[
P(x_g)-P(y_g)-P(z_g)+P(w_g)=t
\]
and
\[
P(x_g)-P(y_g)
\equiv
P(z_g)-P(w_g)
\equiv g\pmod p.
\tag{5}
\]

The first-prime construction already guarantees:

- the four roots in each record are distinct;
- all six crossing score contrasts are \(p\)-units;
- the ordinary/square/resultant first-prime genericity conditions;
- nonzero Type-II slope determinant after A01 trimming.

The chosen family
\[
\mathcal E_{p,t}
=
\{r_g:g\in\mathcal G_{p,t}\}
\]
therefore has
\[
\boxed{
m:=|\mathcal E_{p,t}|
\ge
n^{1+\delta/2-o(1)}
}
\tag{6}
\]
and **distinct score-row color \(g\) on every record**.

## 3. It lies above the finite-field square-root threshold

The real first prime has scale
\[
p=n^{2-o(1)}.
\]
Hence
\[
\sqrt p=n^{1-o(1)}.
\]
Equation (6) gives
\[
\boxed{
m\ge p^{1/2+\delta/4-o(1)}.
}
\tag{7}
\]

So a counterexample forces a fixed-level record set, all marked by the same genuine prime, whose row-color support lies by a fixed power **above** the finite-field square-root threshold.

This is a much sharper endpoint than merely saying one fixed level is superlinear.

## 4. A07 generic fixed-level machinery applies inside the same prime

Because (6) is a genuine bad nonzero fixed level, A07's bad-level extraction applies after replacing its excess parameter by \(\delta/2-o(1)\).

After deleting \(o(m^2)\) ordered pairs of records, one may impose simultaneously:

- eight physical roots distinct across the pair;
- large separation in A07 product coordinates \(A,B,C,R\);
- large corrected tangent excess;
- nondegenerate A03 two-coordinate pair code;
- large outer cubic-pair score shift and both side-potential shifts;
- avoidance of any prescribed short menu of bounded-degree defect curves.

All of these records remain marked by the **same prime \(p\)** and retain distinct row colors \(g\).

Likewise A07's endpoint-disjoint colored-cycle amplification gives, for every fixed sufficiently large cycle length depending on \(\delta\), polynomially many true cycles entirely inside this one \((p,t)\) family.

Thus the remaining problem is a same-prime finite-field/arithmetic obstruction, not a cross-prime synchronization problem.

## 5. Why this is exactly the sharp row-count endpoint

A08 constructs active-row-linear models at scale
\[
m\asymp n\asymp\sqrt p.
\]
They show that the threshold \(m\ll\sqrt p\,M^{o(1)}\) cannot be improved by a fixed power using only the current local genericity hypotheses.

Equation (7) shows that a genuine fixed-ratio counterexample must cross that threshold by
\[
p^{\delta/4-o(1)}.
\]

Therefore it is enough to prove the following sharp finite-field statement:

> on one nonzero exact scalar level and one cleaned genuine first prime \(p\asymp n^2\), the number of active score rows is
> \[
> O(p^{1/2+o(1)}).
> \]

This is precisely the linear active-row criterion, now derived as a single-cell square-root barrier.

## 6. Next

Exploit the fact that the active row-color set
\[
G=\mathcal G_{p,t}\subset\mathbf F_p
\]
has size
\[
|G|>p^{1/2+\delta/4-o(1)}
\]
while each \(g\in G\) is realized by a generic fixed-level four-root record.

Above the square-root threshold, finite-field additive/multiplicative incidence becomes unavoidable.  The next calculation should combine:

- distinct \(g\);
- nonzero Type-II determinant;
- A07's almost-quadratic nondegenerate pair-code reservoir;
- A02's scaled-potential Gram classification;

all at this **one** prime and **one** exact level.
