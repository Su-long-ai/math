# A2 same-carrier multi-prime B09×voltage Fourier: Haar barrier is removable, homogeneity barrier remains

**Status: PROVED joint multi-prime spectral placement theorem + normalization no-go. Main scalar eighth remains OPEN.**

This note continues the post-extraction root-injective placement theorem on
the same research branch.

That theorem allows one fixed A2 top word, with polynomially many canonical
chains, to be placed simultaneously on any fixed number of root-scale
globally injective prime supports. This makes it possible to ask whether
several independent physical B09/voltage Fourier groups remove the
single-prime Haar-uniform obstruction.

They do.

For three root-scale primes, the joint
\[
\prod_{i=1}^3
\bigl(\mathbf F_{p_i}\times\mathbf F_{p_i}^\times\bigr)
\]
has size \(\asymp n^6\), while one top-word parallel-ladder family has at
most \(n^{4+o(1)}\) ordered chain pairs. Joint Parseval therefore forces
almost all of the rectangle \(\ell^2\) mass away from the all-principal
frequency tuple, even if every single-prime holonomy histogram is individually
near Haar-uniform.

Moreover, after fixing the frequencies at the other two primes, their
physical phases are exactly unit edge multipliers. This is the coefficient
class already allowed by the C02 shared-character/voltage weighted
fourth-trace theorem.

So the **spectral placement / Haar problem is paid** on the same carrier.

However the resulting lower is the \(\ell^2\) mass of the positive ladder
rectangles. The C02 fourth-trace upper controls a first average of the
Schatten-fourth quantity. At the physical normalization these two scales
are still separated by the old positive-first-moment versus collision-second-
moment homogeneity gap.

Thus fixed-many-prime Fourier does not by itself close the scalar theorem.

---

## 1. One fixed clean ladder position

Take one retained cubic word with \(K\) canonical chains, all on the same
fixed-arity multi-prime root-injective carrier supplied by the preceding
note.

Fix one of the three ladder positions. Let
\[
\mathscr R
\]
be the set of genuine root-disjoint checkerboard S4 rectangles obtained from
ordered pairs of distinct chains at that position, after deleting the
already-paid B09/B04 degenerate charts.

Every rectangle \(R\in\mathscr R\) has, for every selected prime \(p_i\),

* the literal B09 holonomy
  \[
  H_{\theta,i}(R)\in\mathbf F_{p_i}^\times;
  \]
* the genuine B04 additive voltage holonomy
  \[
  H_{v,i}(R)\in\mathbf F_{p_i}.
  \]

No new labels are introduced.

Give the rectangles arbitrary nonnegative coefficients
\[
a_R\ge0.
\]

Put
\[
W=\sum_Ra_R,
\qquad
Q_2=\sum_Ra_R^2,
\qquad
N_{\rm eff}=\frac{W^2}{Q_2}.
\tag{1}
\]

Always
\[
N_{\rm eff}\le|\mathscr R|.
\tag{2}
\]

---

## 2. Product Fourier group

For \(J\) selected primes define
\[
G_J
=
\prod_{i=1}^J
\left(
\mathbf F_{p_i}\times\mathbf F_{p_i}^\times
\right).
\]

Its dual is parametrized by
\[
\boldsymbol\xi=(\xi_1,\ldots,\xi_J),
\qquad
\boldsymbol\chi=(\chi_1,\ldots,\chi_J).
\]

For a rectangle define its physical joint label
\[
\Lambda_J(R)
=
\bigl(
H_{v,i}(R),H_{\theta,i}(R)
\bigr)_{1\le i\le J}.
\]

The corresponding Fourier coefficient is
\[
\boxed{
F(\boldsymbol\xi,\boldsymbol\chi)
=
\sum_{R\in\mathscr R}
a_R
\prod_{i=1}^J
e_{p_i}\!\left(\xi_iH_{v,i}(R)\right)
\chi_i\!\left(H_{\theta,i}(R)\right).
}
\tag{3}
\]

The normalization is
\[
|G_J|
=
\prod_{i=1}^Jp_i(p_i-1).
\tag{4}
\]

---

## 3. Exact joint Parseval

Let
\[
M_\lambda
=
\sum_{\Lambda_J(R)=\lambda}a_R.
\]

Orthogonality gives
\[
\boxed{
\frac1{|G_J|}
\sum_{\boldsymbol\xi,\boldsymbol\chi}
|F(\boldsymbol\xi,\boldsymbol\chi)|^2
=
\sum_\lambda M_\lambda^2
\ge
Q_2.
}
\tag{5}
\]

The all-principal tuple is
\[
\boldsymbol\xi=0,
\qquad
\boldsymbol\chi=\mathbf1,
\]
and contributes
\[
|F(0,\mathbf1)|^2=W^2.
\]

Therefore
\[
\boxed{
\frac1{|G_J|}
\sum_{(\boldsymbol\xi,\boldsymbol\chi)\ne(0,\mathbf1)}
|F|^2
\ge
Q_2-\frac{W^2}{|G_J|}
=
Q_2
\left(
1-\frac{N_{\rm eff}}{|G_J|}
\right).
}
\tag{6}
\]

This is the multi-prime analogue of the earlier effective-support identity,
but the ambient group may now be made larger than the entire physical
rectangle family using only a fixed number of genuine primes.

---

## 4. Three primes already remove the Haar obstruction

For a fixed cubic word, one numerical initial witness score supports only
\(M^{o(1)}\) canonical chains. There are at most \(n^2\) possible initial
ordered pair scores. Hence
\[
\boxed{
K\le M^{o(1)}n^2.
}
\tag{7}
\]

Consequently
\[
|\mathscr R|
\le
K^2
\le
M^{o(1)}n^4.
\tag{8}
\]

For three root-scale primes \(p_i\asymp n\),
\[
|G_3|
\asymp
n^6.
\tag{9}
\]

Combining (2), (8), and (9),
\[
\frac{N_{\rm eff}}{|G_3|}
\le
n^{-2+o(1)}.
\]

Thus
\[
\boxed{
\frac1{|G_3|}
\sum_{(\boldsymbol\xi,\boldsymbol\chi)\ne(0,\mathbf1)}
|F|^2
\ge
(1-n^{-2+o(1)})Q_2.
}
\tag{10}
\]

So the all-principal tuple cannot absorb a polynomial fraction of the joint
Fourier square mass.

This conclusion is independent of whether any one of the three
single-prime holonomy histograms is Haar-uniform.

---

## 5. One genuine nontrivial physical coordinate is enough

For each \(i\), let \(\mathcal E_i\) be the normalized square mass of
frequency tuples whose \(i\)-th coordinate is nontrivial:
\[
(\xi_i,\chi_i)\ne(0,1).
\]

Every non-all-principal tuple belongs to at least one such set, so
\[
\sum_{i=1}^J\mathcal E_i
\ge
\frac1{|G_J|}
\sum_{(\boldsymbol\xi,\boldsymbol\chi)\ne(0,\mathbf1)}
|F|^2.
\]

Hence for some \(i\),
\[
\boxed{
\mathcal E_i
\ge
\frac1J
Q_2
\left(
1-\frac{N_{\rm eff}}{|G_J|}
\right).
}
\tag{11}
\]

Average over the frequencies at the other \(J-1\) primes. There exists one
fixed auxiliary tuple
\[
(\boldsymbol\xi_{-i}^\star,\boldsymbol\chi_{-i}^\star)
\]
such that
\[
\boxed{
\frac1{p_i(p_i-1)}
\sum_{(\xi_i,\chi_i)\ne(0,1)}
\left|
F(
\xi_i,\boldsymbol\xi_{-i}^\star;
\chi_i,\boldsymbol\chi_{-i}^\star
)
\right|^2
\ge
\frac{1-o(1)}JQ_2.
}
\tag{12}
\]

Thus a **single actual root-scale prime** carries a genuinely nontrivial
additive/Mellin coordinate after the other physical prime phases are frozen.

No single-prime principal-density estimate is used.

---

## 6. The auxiliary prime phases have the correct edgewise typing

For a checkerboard rectangle
\[
R=(c_1,c_2;d_1,d_2),
\]
both the B09 holonomy and the B04 voltage holonomy are alternating products /
sums of the four physical edge labels.

Therefore, after the frequencies at primes \(k\ne i\) are fixed, their total
factor has the form
\[
\prod_{e\in R}\kappa(e)^{\varepsilon_e},
\qquad
|\kappa(e)|=1,
\tag{13}
\]
where
\[
\kappa(c,d)
=
\prod_{k\ne i}
\chi_k^\star(\theta_{p_k}(c,d))
e_{p_k}\!\left(
\xi_k^\star v_{p_k}(c,d)
\right).
\tag{14}
\]

This is exactly the arbitrary unit edge multiplier allowed in the C02
shared-character/voltage weighted fourth-trace theorem.

Hence the extra primes do **not** create a new direct-sum or coefficient
replication problem.

This settles the operator-typing part of the multi-prime spectral placement.

---

## 7. Why this still does not close the scalar theorem

The lower in (12) is
\[
Q_2=\sum_Ra_R^2.
\]

The positive ladder reservoir is measured by
\[
W=\sum_Ra_R.
\]

Thus the remaining loss is again
\[
\boxed{
W\longrightarrow Q_2.
}
\tag{15}
\]

The three-prime construction changes the size of the Fourier group; it
cannot change coefficient homogeneity.

This is visible even in an equal-weight model. If
\[
a_R=\alpha
\]
on \(T\) rectangles, then
\[
W=\alpha T,
\qquad
Q_2=\alpha^2T.
\]

No number of independent Fourier groups changes the ratio
\[
W^2/Q_2=T.
\]

So multi-prime spectral placement pays the **Haar/principal location**
problem but not the positive-first-moment problem.

---

## 8. Exact relation to the target-scale C02 fourth-trace theorem

The C02 theorem states, for any physical chord family with
\[
0\le b_c\le\beta,
\qquad
\mu=\sum_cb_c\le1,
\]
and arbitrary unit edge multipliers,
\[
\boxed{
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}\|_{S_4}^4
\ll
\beta\mu^2+n^2\beta^2\mu^2.
}
\tag{16}
\]

At the scalar atom scale \(\beta=n^{-2+o(1)}\), this is
\[
n^{-2+o(1)}\mu^2.
\]

The parallel A2 checkerboard is a genuine S4 rectangle, so its mixed block
trace has the correct physical four-edge type. The auxiliary phases (14)
are legal.

But (12) is a **second moment of the selected rectangle Fourier sum**,
whereas (16) is a **first average of the full Schatten-fourth trace**.

Passing from one to the other by Cauchy reintroduces the rectangle effective
support / coefficient-square loss. The diagonal of joint Parseval is too
small at the physical atom scale to contradict (16).

Therefore no closure follows merely by combining (12) and (16).

---

## 9. Current exact frontier

The spectral problem has now split cleanly.

**PAID**

1. same-carrier root-injective placement;
2. any fixed number of independent root-scale prime labels;
3. single-prime Haar-uniform obstruction;
4. auxiliary-prime phase typing;
5. local B09/voltage S4 target-scale upper.

**STILL OPEN**

\[
\boxed{
\text{positive ladder first moment}
\longrightarrow
\text{centered / collision quantity at the same homogeneity}.
}
\tag{17}
\]

This is why the newest main centered kernels are the correct successor:
they subtract the forced principal component before the positive first
moment is squared, rather than trying to recover it afterward by a larger
Fourier group.

No further prime count alone can repair (17).
