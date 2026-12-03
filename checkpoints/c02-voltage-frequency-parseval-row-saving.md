# C02 checkpoint 35 — voltage-frequency Parseval pays all xi at N_g/p

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED all-voltage-frequency \(\ell^2\) bound for one Jacobi character and arbitrary gap weights. Scalar eighth remains open.

Checkpoint 34 proves a square-root operator bound for each fixed voltage
frequency.  Summing that pointwise bound over all
\[
\xi\in\mathbf F_p
\]
would lose the gain.

The correct operation is Parseval in the B04 voltage coordinate.

Because
\[
c=\frac1{\alpha-1}
\]
is a bijection from multiplicative gap ratios
\[
\alpha\in\mathbf F_p^\times\setminus\{1\}
\]
to
\[
c\in\mathbf F_p\setminus\{0,-1\},
\]
the entire \(\xi\)-square sum is exactly the multiplicative correlation
energy of the two gap vectors.

For arbitrary complex gap weights \(a,b\),
\[
\boxed{
\frac1{p^2}
\sum_{\xi\in\mathbf F_p}
|B_{\chi,\xi}(a,b)|^2
\le
\frac{\min(|\operatorname{supp}a|,|\operatorname{supp}b|)}{p}
\|a\|_2^2\|b\|_2^2,
}
\tag{1}
\]
for every multiplicative character \(\chi\), with the convention
\(\chi(0)=0\).

In one genuine score row,
\[
|\operatorname{supp}a|\le N_g.
\]
Hence for row-normalized vectors,
\[
\boxed{
\frac1{p^2}
\sum_\xi |B_{\chi,\xi}|^2
\ll
\frac{N_g}{p}\,M^{o(1)}.
}
\tag{2}
\]

On the live first-prime chart
\[
N_g\le n,\qquad p=n^{2+o(1)},
\]
so
\[
\boxed{
\frac1{p^2}
\sum_\xi |B_{\chi,\xi}|^2
\le
n^{-1+o(1)}.
}
\tag{3}
\]

Thus the **entire voltage-frequency aggregation** already has the missing
one-power scale inside one row and one fixed Jacobi-character block.

The remaining aggregation is now over Jacobi characters, original score
rows, and exact levels.

## 1. Joint weighted gap form

Let
\[
G=\mathbf F_p^\times.
\]
For
\[
j,r\in G,\qquad j\ne r,
\]
put
\[
\alpha=\frac jr,
\qquad
c(j,r)=\frac r{j-r}
=\frac1{\alpha-1},
\tag{4}
\]
and
\[
\lambda(j,r)
=
\frac jr-\frac rj
=
\alpha-\alpha^{-1}.
\tag{5}
\]

Let \(\chi\) be any multiplicative character of
\(\mathbf F_p^\times\), extended by
\[
\chi(0)=0.
\]

For arbitrary
\[
a,b:G\to\mathbf C,
\]
define
\[
\boxed{
B_{\chi,\xi}(a,b)
=
\sum_{\substack{j,r\in G\\j\ne r}}
a_j\overline{b_r}\,
\chi(\lambda(j,r))\,
e_p(\xi c(j,r)).
}
\tag{6}
\]

Checkpoint 34 gives a fixed-\(\xi\) square-root operator bound when
\(\chi\ne1\).  We now sum exactly over \(\xi\).

## 2. Group by the multiplicative gap ratio

For
\[
\alpha\in G
\]
define the multiplicative cross-correlation
\[
\boxed{
C_{a,b}(\alpha)
=
\sum_{r\in G}
a_{\alpha r}\overline{b_r}.
}
\tag{7}
\]

Then
\[
B_{\chi,\xi}(a,b)
=
\sum_{\alpha\ne1}
C_{a,b}(\alpha)\,
\chi(\alpha-\alpha^{-1})\,
e_p\!\left(\frac{\xi}{\alpha-1}\right).
\tag{8}
\]

The map
\[
\alpha\mapsto c=\frac1{\alpha-1}
\]
is injective on
\[
G\setminus\{1\}.
\tag{9}
\]

Therefore additive orthogonality in \(\xi\) has **no cross-ratio
collisions**.

## 3. Exact voltage-frequency Parseval identity

Expand the square and sum over \(\xi\):
\[
\begin{aligned}
\sum_{\xi}
|B_{\chi,\xi}(a,b)|^2
&=
\sum_{\alpha,\beta\ne1}
C_{a,b}(\alpha)
\overline{C_{a,b}(\beta)}
\chi(\lambda(\alpha))
\overline{\chi(\lambda(\beta))}\\
&\qquad\qquad\cdot
\sum_{\xi}
e_p\!\left(
\xi\left[
\frac1{\alpha-1}
-
\frac1{\beta-1}
\right]
\right).
\end{aligned}
\]
By (9), the inner sum is
\[
p
\]
exactly when
\[
\alpha=\beta
\]
and zero otherwise.  Hence
\[
\boxed{
\sum_{\xi\in\mathbf F_p}
|B_{\chi,\xi}(a,b)|^2
=
p
\sum_{\substack{\alpha\in G\\\alpha\ne1}}
|C_{a,b}(\alpha)|^2
|\chi(\alpha-\alpha^{-1})|^2.
}
\tag{10}
\]

Since
\[
|\chi(u)|\le1,
\]
\[
\boxed{
\sum_{\xi}
|B_{\chi,\xi}(a,b)|^2
\le
p
\sum_{\alpha\in G}
|C_{a,b}(\alpha)|^2.
}
\tag{11}
\]

This identity is valid for the principal character too; the antipodal
ratio \(\alpha=-1\) is simply deleted by the convention at phase zero.

## 4. Multiplicative Young inequality

Let
\[
S_a=|\operatorname{supp}a|,
\qquad
S_b=|\operatorname{supp}b|.
\]
The correlation (7) is convolution on \(G\).

Young's inequality gives
\[
\|C_{a,b}\|_2
\le
\|a\|_2\|b\|_1
\le
S_b^{1/2}\|a\|_2\|b\|_2.
\tag{12}
\]
By symmetry,
\[
\|C_{a,b}\|_2
\le
S_a^{1/2}\|a\|_2\|b\|_2.
\tag{13}
\]
Therefore
\[
\boxed{
\sum_\alpha|C_{a,b}(\alpha)|^2
\le
\min(S_a,S_b)
\|a\|_2^2\|b\|_2^2.
}
\tag{14}
\]

Combining (11) and (14),
\[
\boxed{
\sum_{\xi}
|B_{\chi,\xi}(a,b)|^2
\le
p\,\min(S_a,S_b)
\|a\|_2^2\|b\|_2^2.
}
\tag{15}
\]

After the \(p^{-1}\) voltage-Fourier normalization,
\[
\boxed{
\frac1{p^2}
\sum_{\xi}
|B_{\chi,\xi}(a,b)|^2
\le
\frac{\min(S_a,S_b)}p
\|a\|_2^2\|b\|_2^2.
}
\tag{16}
\]

This proves (1).

## 5. Original score row: the support size is at most the row population

Fix one original A01 score row
\[
\mathcal R_g
=
\{(x,y):P(x)-P(y)\equiv g\pmod p\},
\]
with population
\[
N_g.
\]

Every row chord has one nonzero physical gap
\[
j=x-y.
\]
Therefore the number of distinct active gaps is trivially at most
\[
\boxed{S_g\le N_g.}
\tag{17}
\]

In fact one fixed \((g,j)\) has only \(M^{o(1)}\) physical chords on the
large-prime chart, but (17) is already enough for the support exponent.

Let arbitrary physical weights \(w_e\) be collapsed to the gap vector
\[
a_j
=
\sum_{\substack{e\in\mathcal R_g\\j(e)=j}}w_e.
\tag{18}
\]
The fixed-gap row fibre gives
\[
\boxed{
\|a\|_2^2
\le
M^{o(1)}
\sum_{e\in\mathcal R_g}|w_e|^2.
}
\tag{19}
\]

For two such vectors from the same row, (16)--(19) yield
\[
\boxed{
\frac1{p^2}
\sum_{\xi}|B_{\chi,\xi}|^2
\le
M^{o(1)}
\frac{N_g}{p}
\left(\sum_e|w_e|^2\right)
\left(\sum_{e'}|w'_{e'}|^2\right).
}
\tag{20}
\]

If the physical vectors already carry the genuine
\[
N_g^{-1/2}
\]
row normalization and have row-normalized \(\ell^2\) mass \(O(1)\), then
\[
\boxed{
\frac1{p^2}
\sum_\xi|B_{\chi,\xi}^{\rm norm}|^2
\ll
M^{o(1)}\frac{N_g}{p}.
}
\tag{21}
\]

## 6. Critical first-prime scale gives the missing n^{-1}

On the live cleaned first-prime chart,
\[
p=n^{2+o(1)}
\]
and
\[
N_g\le n.
\]
Therefore
\[
\boxed{
\frac{N_g}{p}
\le
n^{-1+o(1)}.
}
\tag{22}
\]

Substituting into (21),
\[
\boxed{
\frac1{p^2}
\sum_\xi|B_{\chi,\xi}^{\rm norm}|^2
\le
n^{-1+o(1)}.
}
\tag{23}
\]

This is not a fixed-frequency estimate.  It pays the **whole**
\(\xi\)-family in squared norm.

The mechanism is exact:
- voltage Fourier orthogonality separates multiplicative gap ratios;
- one original row contains only \(N_g\le n\) active gaps;
- the prime has size \(p=n^{2+o(1)}\).

No Weil bound is needed for (23).  The Jacobi character may be arbitrary.

## 7. Relation to checkpoint 34

Checkpoint 34 gives, for nontrivial \(\chi\),
\[
\|T_{\chi,\xi}\|\ll\sqrt p
\]
for **each fixed** \(\xi\).

Checkpoint 35 gives
\[
p^{-2}\sum_\xi|B_{\chi,\xi}|^2
\ll
S/p
\]
for **all** \(\xi\) together.

They are complementary:
- checkpoint 34 is useful in a trace where one voltage frequency has already
  been selected;
- checkpoint 35 is stronger when the actual argument naturally preserves
  the whole Fourier family.

The second situation is exactly what the multilevel voltage delta and
row-carry Fourier formulations provide.

## 8. Remaining character aggregation

Equation (23) is uniform in \(\chi\), but summing it over all
\[
p-1
\]
multiplicative characters by triangle/Cauchy would lose a power.

The next exact calculation is therefore Mellin Plancherel in the phase
coordinate.

For fixed \(\xi\),
\[
\sum_\chi |B_{\chi,\xi}|^2
\]
forces equality
\[
\lambda(\alpha)=\lambda(\beta).
\]
The phase map has exactly the two algebraic branches
\[
\boxed{
\beta=\alpha,
\qquad
\alpha\beta=-1.
}
\tag{24}
\]

Thus the full character aggregation reduces to:
1. the same-ratio diagonal, already visible in (10);
2. one explicit antipodal multiplicative correlation.

The highest-value successor is to compute this double
\[
(\chi,\xi)
\]
Plancherel exactly and test whether the antipodal branch is paid by the
existing A01/B01 reflection/split-slope cleanup or carries only the same
\(N_g/p\) energy.

If so, the entire local Jacobi/voltage transform — all characters and all
voltage frequencies — will be at the missing \(n^{-1}\) row-normalized
scale.

No scalar-eighth closure is claimed.
