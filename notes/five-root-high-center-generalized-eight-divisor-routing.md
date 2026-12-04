# High-center branch universally routes to a generalized two-center eight-divisor parallelogram

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved a stronger arithmetic routing that removes the derivative-colour split as a necessary supplier branch.  Two attached heavy centers need not have the same derivative value.  Their near-linear heavy base sets already align, by the low-doubling canonical CRT carrier, into one exact eight-divisor parallelogram carrying two possibly different fixed derivative equations.  Scalar eighth remains OPEN at elimination of this generalized eight-divisor system.

This strengthens both

* \`five-root-heavy-derivative-attachment-dichotomy.md\`; and
* \`five-root-high-center-derivative-color-dichotomy.md\`.

The key audit is simple but important:

> in main checkpoint
> \`c01-two-center-eight-divisor-heavy-derivative.md\`,
> the construction of the common translation \(v\), the four exact score
> positions, and the eight pairwise-private divisor coordinates never uses
> equality of the two derivative values.

Equality of the derivative values is only an extra equation inherited from
the historical source of the two heavy fibres.

Therefore the same construction works for
\[
b_e\ne b_f.
\]

## 1. High-center input

Work in one synchronized root-private CRT book
\[
\mathcal B,
\qquad
|\mathcal B|=K,
\]
with
\[
\boxed{
|\Gamma(\mathcal B)-\Gamma(\mathcal B)|
=
K^{1+o(1)}
}
\tag{1}
\]
for the canonical lift coordinate
\[
\Gamma(R)=(\rho_R,L_R).
\]

Fix one high-load underlying outer pair
\[
(R_*,S_*),
\qquad
S_*=R_*+d_*,
\tag{2}
\]
where
\[
d_*\ne0
\]
is the literal canonical CRT translation and
\[
U\ne0
\]
its exact upper-score translation.

By definition of the heavy-derivative attachment set, every attached center
\[
e\in\mathcal C(R_*,S_*)
\]
comes from one genuine heavy carrier
\[
(e,d_*,b_e,\text{port})
\]
with a base set
\[
A_e
=
\{
R\in\mathcal B:
R+d_*\in\mathcal B,\
\partial_{d_*}F_e(R)=b_e
\}
\]
satisfying
\[
\boxed{
|A_e|=K^{1-o(1)}.
}
\tag{3}
\]

The derivative value
\[
b_e\in G_q
\]
may depend on the center.

## 2. Take any two attached centers

Choose any two distinct centers
\[
e\ne f
\]
from the high-load attachment class.

They have

* the same book \(\mathcal B\);
* the same nonzero direction \(d_*\), because both attach to the same
  underlying ordered pair (2);
* near-linear base sets
  \[
  |A_e|,|A_f|=K^{1-o(1)};
  \]
* fixed but possibly different derivative values
  \[
  b_e,\qquad b_f.
  \]

No same-colour assumption is made.

## 3. The two heavy base sets align without using the derivative values

Every ordered pair
\[
(X,Y)\in A_e\times A_f
\]
determines one exact canonical translation
\[
v=\Gamma(Y)-\Gamma(X).
\]

Therefore
\[
\sum_v
\#\{
X\in A_e:
X+v\in A_f
\}
=
|A_e||A_f|
=
K^{2-o(1)}.
\tag{4}
\]

All such translations lie in
\[
\Gamma(\mathcal B)-\Gamma(\mathcal B),
\]
whose cardinality is \(K^{1+o(1)}\) by (1).

Hence some exact translation
\[
v
\]
satisfies
\[
\boxed{
\#\{
X\in A_e:
X+v\in A_f
\}
=
K^{1-o(1)}.
}
\tag{5}
\]

This is exactly §1 of the C01 two-center proof.

No derivative equation has been used.

## 4. Remove the three q-column resonances

Let
\[
u_q\ne0
\]
be the q-column jump of \(d_*\).

For a fixed source record and a prescribed q-column jump there is at most
one target strip record, because the synchronized strip contains at most one
record per q-column.

Thus the total number of aligned pairs whose translation \(v\) has q-column
jump in
\[
0,\quad u_q,\quad -u_q
\]
is only
\[
O(K).
\]

Compared with the \(K^{2-o(1)}\) total in (4), these directions are
negligible.

So (5) may be achieved with
\[
\boxed{
v_q\notin\{0,\pm u_q\}.
}
\tag{6}
\]

Again this uses only the physical strip geometry.

## 5. Four genuine records and two derivative equations

Let
\[
V
\]
be the exact upper-score translation corresponding to \(v\).

For every \(X\) in the aligned family (5),
\[
X,\quad X+d_*,\quad X+v,\quad X+v+d_*
\tag{7}
\]
are four distinct genuine root-private strip records.

If
\[
S=S(X),
\]
their exact upper pair scores are
\[
\boxed{
S,\quad S+U,\quad S+V,\quad S+U+V.
}
\tag{8}
\]

The horizontal derivative equations are
\[
\boxed{
\partial_{d_*}F_e(X)=b_e,
}
\tag{9}
\]
\[
\boxed{
\partial_{d_*}F_f(X+v)=b_f.
}
\tag{10}
\]

The historical C01 theorem had
\[
b_e=b_f.
\]
Nothing in the physical alignment requires this equality.

The generalized system simply retains the ordered pair of fixed values
\[
\boxed{
(b_e,b_f).
}
\tag{11}
\]

## 6. Eight exact divisor coordinates are unchanged

For the depressed cubic put
\[
\Lambda(T)=AT+B_0,
\qquad
A\ne0.
\]

For
\[
r\in
\mathcal R
=
\{0,U,V,U+V\},
\]
let
\[
\sigma_r
\]
be the transformed upper-pair sum at exact score \(S+r\), and
\[
\tau_r
\]
the transformed lower-pair sum at exact score \(S+r-h\).

Then
\[
\boxed{
\sigma_r\mid\Lambda(S+r),
\qquad
\tau_r\mid\Lambda(S+r-h).
}
\tag{12}
\]

These are the same eight divisor coordinates as in C01:
\[
\boxed{
\{
\sigma_r,\tau_r:
r\in\mathcal R
\}.
}
\tag{13}
\]

The q-column condition (6), together with
\[
q\mid h,
\]
makes all eight exact pair scores
\[
S+r-\epsilon h
\]
pairwise distinct.

## 7. Outside-mask prime disjointness is unchanged

Define
\[
\boxed{
\mathfrak M
=
A
\prod_{\substack{
(r,\epsilon)<(r',\epsilon')\\
r,r'\in\mathcal R,\ 
\epsilon,\epsilon'\in\{0,1\}
}}
\left|
(r'-r)-(\epsilon'-\epsilon)h
\right|.
}
\tag{14}
\]

Exactly as in C01:

* every factor in (14) is nonzero;
* \(\mathfrak M\) has polynomial height;
* if a prime outside \(\mathfrak M\) divided two different coordinates from
  (13), it would divide the difference of the corresponding affine
  \(\Lambda\)-values, contradiction.

Therefore
\[
\boxed{
\text{outside }\mathfrak M,
\text{ the eight divisor coordinates have pairwise disjoint prime support.}
}
\tag{15}
\]

This statement is completely independent of whether
\[
b_e=b_f.
\]

## 8. Exact reconstruction is unchanged

For every upper coordinate,
\[
\Delta_{\sigma_r}^2
=
\frac{
4\Lambda(S+r)/\sigma_r
-\sigma_r^2
-4\kappa
}{3},
\tag{16}
\]
and similarly
\[
\Delta_{\tau_r}^2
=
\frac{
4\Lambda(S+r-h)/\tau_r
-\tau_r^2
-4\kappa
}{3}.
\tag{17}
\]

After finite orientation choices, the four roots of each of the four
records are reconstructed from the divisor sums and square-root signs.

Hence the generalized high-center system is a bounded-degree arithmetic
system in

* one varying exact base score \(S\);
* eight pairwise outside-mask-prime-disjoint divisor coordinates;
* their square-root signs;
* one fixed derivative equation (9) at center \(e\);
* one fixed derivative equation (10) at center \(f\);

with **no equality condition between the two right-hand sides**.

## 9. Consequence for the high-center attachment branch

The previous routing split high center load according to the derivative
colours \(b_e\).

That split is no longer necessary for arithmetic synchronization.

As soon as one underlying outer pair has at least two attached heavy
centers, choose any two of them.  Equations (3)--(17) give the generalized
eight-divisor normal form.

Thus:
\[
\boxed{
\text{high auxiliary-center attachment}
\Longrightarrow
\text{generalized two-center eight-divisor arithmetic},
}
\tag{18}
\]
independently of derivative-colour concentration or dispersion.

The colour dichotomy remains a valid optional refinement:

* same-\(b\) gives the stronger historical system;
* broad-\(b\) gives two distinct fixed derivative constants.

But neither branch needs to return to the two-port operator merely to obtain
an arithmetic carrier.

## 10. Combine with the private-prime barrier

The private-prime theorem used in
\`five-root-eight-divisor-fully-coupled-carrier-barrier.md\`
depends only on the aligned exact score/divisor structure (12)--(17).

It does not require
\[
b_e=b_f.
\]

Therefore every bounded-degree characteristic-zero carrier supporting a
near-full generalized high-center family must still be fully coupled at all
eight divisor boundaries.

So the entire high-center branch now has the arithmetic frontier
\[
\boxed{
\text{two fixed derivative equations}
+
\text{eight private divisor directions}
+
\text{only fully-coupled exact carriers may remain rich}.
}
\tag{19}
\]

## 11. Updated generic p-score-unit supplier routing

The generic heavy-derivative branch may now be organized as

\[
\boxed{
\begin{array}{c}
\text{heavy q-derivative supplier}\\
\Downarrow\\
\text{auxiliary-center attachment}\\
\Downarrow\\
\text{low load}
\quad\text{or}\quad
\text{high load}\\
\Downarrow\hspace{25mm}\Downarrow\\
\text{five-root paid}
\quad
\text{generalized eight-divisor arithmetic}.
\end{array}
}
\tag{20}
\]

There is no longer a compulsory high-center spectral branch on the supplier
side.

The remaining P0 is purely arithmetic:

> eliminate/classify the generalized eight-divisor system with two fixed
> one-port derivative equations, allowing distinct values
> \((b_e,b_f)\).

A successful elimination may of course later use the signed/two-port
operator, but it is not needed to place the high-center carrier into one
exact arithmetic object.
