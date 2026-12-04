# Adversarial closure verifier — pinned Minkowski energy upgrades the global p-product support to \(K^{2/3}\)

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved a stronger positive marginal theorem on the canonical root-private heavy strip. The unrestricted scalar eighth remains OPEN.

Let

\[
\mathcal B=\{R_1,\ldots,R_K\}
\]

be one polynomial root-private synchronized heavy strip on the paid-complement \(p\)-unit branch.

For distinct leaves define the genuine first-prime centered product

\[
W_{jk}
=
-(A_k-A_j)(B_k-B_j)
\in\mathbf F_p.
\]

The recent pinned Minkowski theorem proves

\[
\boxed{
\mathcal E_{\rm pin}
:=
\sum_{j=1}^K
\sum_{w\in\mathbf F_p}
r_j(w)^2
\ll
M^{o(1)}K^{7/3},
}
\tag{1}
\]

where

\[
r_j(w)
=
\#\{k\ne j:W_{jk}=w\}.
\]

The zero-product sector satisfies only \(O(K)\) ordered pairs and is already paid separately.

This note converts (1) into a stronger **global** collision/support theorem.

---

## 1. Global product multiplicities

Put

\[
m(w)
=
\#\{(j,k):j\ne k,\ W_{jk}=w\}
=
\sum_jr_j(w).
\tag{2}
\]

For each fixed \(w\), Cauchy in the pin \(j\) gives

\[
m(w)^2
\le
K\sum_jr_j(w)^2.
\]

Summing over \(w\),

\[
\boxed{
\sum_wm(w)^2
\le
K\mathcal E_{\rm pin}
\ll
M^{o(1)}K^{10/3}.
}
\tag{3}
\]

This is a global Rényi-2 energy bound for the actual physical p-product labels.

It is stronger than merely bounding one fixed \(w\)-fibre by \(O(K^{3/2})\).

---

## 2. Global support is at least \(K^{2/3}\)

Let

\[
T_{\ne0}
=
\sum_{w\ne0}m(w).
\]

The existing zero-product deletion gives

\[
T_{\ne0}
=
K(K-1)-O(K)
=
K^2(1-o(1))
\]

for polynomial \(K\).

By Cauchy over the nonzero label support,

\[
T_{\ne0}^2
\le
|\operatorname{supp}(W)\setminus\{0\}|
\sum_{w\ne0}m(w)^2.
\]

Using (3),

\[
\boxed{
|\operatorname{supp}(W)\setminus\{0\}|
\gg
M^{-o(1)}K^{2/3}.
}
\tag{4}
\]

Thus the previous \(K^{1/2}\) support lower from the pointwise Kővári--Sós--Turán fibre bound can be sharpened to

\[
\boxed{K^{2/3-o(1)}.}
\]

The two theorems are complementary:

- fixed-\(w\) KST gives a worst-cell cap \(O(K^{3/2})\);
- pinned energy gives the stronger aggregate collision/support exponent.

---

## 3. Most pair mass avoids very heavy p-product cells

For any threshold \(L>0\),

\[
\sum_{w:m(w)>L}m(w)
\le
\frac1L\sum_wm(w)^2.
\]

Hence by (3),

\[
\boxed{
\sum_{w:m(w)>L}m(w)
\ll
M^{o(1)}
\frac{K^{10/3}}{L}.
}
\tag{5}
\]

Taking

\[
L=K^{4/3+\eta}
\]

for fixed \(\eta>0\),

\[
\boxed{
\sum_{w:m(w)>K^{4/3+\eta}}m(w)
\ll
M^{o(1)}K^{2-\eta}.
}
\tag{6}
\]

So a \(1-o(1)\) fraction of all ordered leaf pairs lies in p-product cells of global multiplicity at most

\[
K^{4/3+\eta}.
\]

This is stronger than the uniform \(K^{3/2}\) bound on the bulk, although not on the worst exceptional cell.

---

## 4. Conditional Rényi interpretation

Choose a uniformly random ordered distinct leaf pair \((J,K')\).

Conditioned on the source pin \(J=j\), its p-product collision probability is

\[
\sum_w
\left(
\frac{r_j(w)}{K-1}
\right)^2.
\]

Averaging in \(j\) and using (1),

\[
\boxed{
\mathbb E_j
\sum_w
\left(
\frac{r_j(w)}{K-1}
\right)^2
\ll
M^{o(1)}K^{-2/3}.
}
\tag{7}
\]

Thus the average conditional Rényi-2 entropy satisfies

\[
\boxed{
H_2(W_{JK'}\mid J)
\ge
\left(\frac23-o(1)\right)\log K.
}
\tag{8}
\]

So the first-prime product label is strongly diffuse even after the physical center leaf is exposed.

---

## 5. Weighted dyadic form

On the usual retained reciprocal-row dyad

\[
N_{g(R_j)}\asymp G,
\]

every ordered pair atom has comparable positive weight

\[
a_{jk}\asymp G^{-2}
\]

up to \(M^{o(1)}\).

Define

\[
M_w
=
\sum_{j\ne k:W_{jk}=w}a_{jk}.
\]

Then (3) immediately gives

\[
\boxed{
\sum_wM_w^2
\ll
M^{o(1)}
G^{-4}K^{10/3}.
}
\tag{9}
\]

The total nonzero p-product pair mass is

\[
\asymp
G^{-2}K^2.
\]

Therefore the effective weighted p-product support is again

\[
\boxed{
\frac{(\sum_wM_w)^2}{\sum_wM_w^2}
\gg
M^{-o(1)}K^{2/3}.
}
\tag{10}
\]

No crossed-row population or surrogate weight is used.

---

## 6. Relation to the transverse q-increment

The same strip has the separate exact q-column theorem

\[
\#\{(j,k):\tau_{jk}\equiv t\pmod q\}
\le K
\]

and hence

\[
|\operatorname{supp}(\tau\bmod q)|\ge K-1.
\]

The current note **does not multiply** the two marginal support bounds.

The p-product \(W\) and q-increment \(\tau\) live at different genuine native primes, and strong correlation between them remains possible.

Thus it would be invalid to infer

\[
|\operatorname{supp}(\tau,W)|
\gg K^{5/3}.
\]

The valid conclusion is only that both marginals are genuinely broad, with the stronger p-side exponent (4).

---

## 7. Sharp interface warning

The pinned estimate controls collisions sharing the **same source leaf**.

A fixed q-increment cell is a directed matching: each source leaf has at most one target.

Therefore the pinned theorem does not improve the worst-case size of one joint \((\tau,W)\)-cell below \(K\).

The quantifiers are transverse:

\[
\text{pinned }W\text{-energy}
\quad\text{vs.}\quad
\text{q-translation matching}.
\]

Any joint-support improvement needs an additional same-physical-pair relation between the p-potential point and the q-column coordinate.

This is exactly the remaining two-native coupling problem.

---

## 8. Verifier verdict

**PROVED**

\[
\boxed{
\sum_wm(w)^2
\ll
M^{o(1)}K^{10/3},
}
\]

and hence

\[
\boxed{
|\operatorname{supp}(W)\setminus\{0\}|
\gg
M^{-o(1)}K^{2/3}.
}
\]

**NOT PROVED**

any multiplicative gain from combining this with the \(K\)-sized q-increment support.

**LIVE P0**

Exploit the actual joint map

\[
(j,k)
\longmapsto
(\tau_{jk}\bmod q,\ W_{jk}\bmod p)
\]

or prove that near-minimal joint expansion forces a paid characteristic-zero / cross-prime carrier.

The unrestricted scalar eighth estimate remains OPEN.
