# Transverse q-mark refinement — remove score-degenerate ladders and expose a q-torus relation

**Branch:** research/b09-a02-transverse-q-parallel-ladders-20261204  
**Status:** PROVED. On every superlinear parallel full-label block, the direct q-bank supplier may be refined so that, on \(K^{2-o(1)}\) marked chain pairs, all vertical score alignments are nonzero modulo q. Consequently every ladder position carries the genuine multiplicative identity
\[
\frac{j'_r}{j_r}\frac{Q'_r}{Q_r}=1
\pmod q.
\]
This is a second-prime arithmetic relation on the same physical p-root-injective ladder. It is not a second B09 holonomy.

---

## 1. Setup and typical q-bank

Keep the notation of the transverse-q supplier.

A canonical chain has witness chords
\[
c_r=(u_r,v_r),
\qquad
0\le r\le m,
\]
with exact scores
\[
d_r=P(u_r)-P(v_r)=d_0+p_r.
\]

A parallel mate has
\[
d'_r=d_r+\Delta.
\]

The direct supplier already gives \(K^{2-o(1)}\) chain pairs with a root-scale prime
\[
q\asymp n
\]
such that
\[
q\mid\Delta
\]
and
\[
q\nmid D_r
\qquad(0\le r<m).
\]

Choose the q-bank from the standard typical root-scale primes for which the physical root residue multiplicities
\[
m_q(a)=\#\{x\in A:x\equiv a\pmod q\}
\]
satisfy
\[
\boxed{
\mathcal R_q
:=
\sum_{a\in\mathbf F_q}m_q(a)^2
\le
n^{1+o(1)}.
}
\tag{1}
\]

The usual prime-bank second-moment argument leaves a positive-density bank with (1).

---

## 2. A q-divisible chord score is a union of two low-energy residue relations

For a physical chord
\[
c=(x,y),
\]
write
\[
j(c)=x-y
\]
and
\[
Q_\kappa(c)=x^2+xy+y^2+\kappa.
\]

Then exactly
\[
\boxed{
d(c)=P(x)-P(y)=j(c)Q_\kappa(c).
}
\tag{2}
\]

Therefore
\[
q\mid d(c)
\]
implies
\[
q\mid j(c)
\qquad\text{or}\qquad
q\mid Q_\kappa(c).
\tag{3}
\]

### Root-collision part

The number of physical ordered chords with
\[
x\equiv y\pmod q
\]
is exactly
\[
\sum_a m_q(a)^2
=
\mathcal R_q
\le
n^{1+o(1)}.
\tag{4}
\]

### Cofactor-conic part

Modulo q, the relation
\[
x^2+xy+y^2+\kappa=0
\tag{5}
\]
has degree at most two in \(y\) for each fixed \(x\), and symmetrically degree at most two in \(x\) for each fixed \(y\).

Let \(A_Q\) be its bipartite residue adjacency matrix. Its row and column degrees are at most two, so
\[
\|A_Q\|_{2\to2}\le2.
\]

With the residue multiplicity vector \(m_q\),
\[
\sum_{\substack{x,y\in A\\Q_\kappa(x,y)\equiv0\pmod q}}1
=
\langle m_q,A_Qm_q\rangle
\le
2\|m_q\|_2^2
=
2\mathcal R_q.
\tag{6}
\]

Hence the total number of physical chords with score divisible by q is
\[
\boxed{
\#\{c:q\mid d(c)\}
\le
3\mathcal R_q
\le
n^{1+o(1)}.
}
\tag{7}
\]

This uses the actual sparse physical roots, not the full finite field.

---

## 3. Only \(n^{1+o(1)}\) canonical chains are q-score-degenerate

Fix one chain position \(r\).

A fixed physical chord at that position determines its complete natural tag and hence the exact initial score \(d_0\). At every other position the exact score is then fixed.

By the nonzero binary cubic-score fibre theorem, the number of canonical selected chains containing that fixed chord at position r is
\[
M^{o(1)}.
\tag{8}
\]

Combining (7)--(8), the number of selected chains for which
\[
q\mid d_r
\]
at one fixed position is at most
\[
n^{1+o(1)}.
\]

There are only \(m+1=O(1)\) positions, so with
\[
B_q
=
\#\{\mathcal C:
q\mid d_r(\mathcal C)
\text{ for some }r\},
\]
we have
\[
\boxed{
B_q\le n^{1+o(1)}.
}
\tag{9}
\]

---

## 4. The total q-incidence of bad chains is only \(K M^{o(1)}\)

Each canonical chain has only \(m+1=O(1)\) nonzero exact scores
\[
d_0,\ldots,d_m.
\]

Each nonzero polynomial-height integer has only
\[
O(1)
\]
prime divisors in a fixed root-scale interval \(q\asymp n\).

Therefore one chain belongs to the bad set \(B_q\) for only \(M^{o(1)}\) primes in the q-bank.

Summing over q,
\[
\boxed{
\sum_{q\in\mathcal Q}B_q
\le
K M^{o(1)}.
}
\tag{10}
\]

---

## 5. Bad q-marked pairs are fixed-power negligible

Suppose a pair
\[
(\mathcal C,\mathcal C')
\]
has
\[
q\mid\Delta.
\]

Then
\[
d'_r\equiv d_r\pmod q
\]
for every position r.

Consequently, if one of the two chains is q-score-degenerate at any position, so is the other.

Thus the number of q-marked pairs contaminated by a zero score is at most
\[
B_q^2.
\]

Sum over q:
\[
\sum_q B_q^2
\le
\left(\max_qB_q\right)
\sum_qB_q.
\]
Using (9)--(10),
\[
\boxed{
\sum_q B_q^2
\le
K n^{1+o(1)}.
}
\tag{11}
\]

The direct transverse-q supplier gives total marked attachments
\[
\boxed{
K^2M^{-o(1)}.
}
\tag{12}
\]

If
\[
K\ge n^{1+\eta}
\]
for fixed \(\eta>0\), then
\[
K n^{1+o(1)}
=
n^{-\eta+o(1)}K^2.
\]

Therefore deleting every score-degenerate q-marked pair loses only a fixed-power fraction.

We retain
\[
\boxed{
K^{2-o(1)}
}
\tag{13}
\]
marked chain pairs satisfying simultaneously
\[
\boxed{
q\mid\Delta,
\qquad
q\nmid D_r,
\qquad
q\nmid d_rd'_r
\quad
\text{for all }r.
}
\tag{14}
\]

---

## 6. Nonzero vertical score alignment gives a multiplicative q-torus relation

For every retained pair and every position r,
\[
d'_r\equiv d_r\not\equiv0\pmod q.
\]

Using the exact factorization (2),
\[
j'_rQ'_r
\equiv
j_rQ_r
\not\equiv0
\pmod q.
\tag{15}
\]

Hence all four factors are nonzero modulo q and
\[
\boxed{
\lambda_r
:=
\frac{j'_r}{j_r}
=
\frac{Q_r}{Q'_r}
\in\mathbf F_q^\times.
}
\tag{16}
\]

Equivalently,
\[
\boxed{
\frac{j'_r}{j_r}
\frac{Q'_r}{Q_r}
=1
\pmod q.
}
\tag{17}
\]

Thus the vertical pair of chord states lies on the q-torus orbit
\[
(j,Q)\mapsto(\lambda j,\lambda^{-1}Q)
\]
inside the nonzero score surface
\[
jQ=d_r.
\]

This is a genuine second-prime multiplicative relation on the same actual ladder.

---

## 7. One shared q acts at every position of the parallel bundle

The same q divides the single vertical displacement
\[
\Delta=d'_r-d_r
\]
for all r.

Therefore the torus ratios
\[
\lambda_0,\ldots,\lambda_m
\]
all live in the **same**
\[
\mathbf F_q^\times.
\]

There are two structurally different sectors.

### Constant q-torus sector

\[
\lambda_0=\lambda_1=\cdots=\lambda_m.
\tag{18}
\]

Then the two full witness chains are vertically related modulo q by one common torus dilation on every natural chord factor
\[
(j_r,Q_r).
\]

This is a rigid bounded-degree modular carrier and is a natural candidate for a direct incidence/payment theorem.

### Varying q-torus sector

For some r,
\[
\lambda_{r+1}\ne\lambda_r.
\tag{19}
\]

Then the ratio
\[
\boxed{
\omega_r
=
\lambda_{r+1}/\lambda_r
\ne1
}
\tag{20}
\]
is a genuine nontrivial q-multiplicative transition label between adjacent ladder positions.

This produces a new arithmetic coordinate which is independent of the p-B09 holonomy in the sense of provenance: p controls the literal B09 rational phase, while q is forced by the exact characteristic-zero vertical score displacement.

No algebraic independence theorem between the two is claimed yet.

---

## 8. Character form

For every multiplicative character
\[
\psi\in\widehat{\mathbf F_q^\times},
\]
equation (17) gives
\[
\boxed{
\psi(j'_r/j_r)
=
\overline{\psi(Q'_r/Q_r)}.
}
\tag{21}
\]

In the varying sector,
\[
\psi(\omega_r)
=
\psi(\lambda_{r+1})
\overline{\psi(\lambda_r)}
\]
is a true q-character phase attached to the change of vertical torus ratio.

This q-character is **not** another copy of the B09 p-character. It comes from the exact factorization of the integer chord score.

Any future two-character argument must keep that distinction.

---

## 9. Implication for a superlinear p-rank-one correspondence

Apply the same refinement inside any superlinear family
\[
\mathscr S
\]
of canonical chains lying on a harmful p-modular B09 rank-one correspondence, with
\[
|\mathscr S|\ge n^{1+\eta}.
\]

Then, after deleting only a fixed-power fraction of q-marked pairs, one obtains
\[
|\mathscr S|^{2-o(1)}
\]
pairs which satisfy both:

1. the original p-modular B09 rank-one geometry on each chain;
2. the nondegenerate q-torus relations (16)--(17) between the two chains at every position.

Thus a superlinear exceptional p-correspondence must support a dense family of independent-prime vertical torus alignments.

This is substantially stronger than the bare condition
\[
q\mid\Delta.
\]

---

## 10. Exact successor

The remaining exceptional-branch target is now:

> classify or bound a superlinear family of p-root-injective B09 rank-one chains which, on a dense pair set, admit independent root-scale q-torus alignments
> \[
> (j_r,Q_r)\mapsto(\lambda_rj_r,\lambda_r^{-1}Q_r)
> \]
> across the entire fixed full-label word.

Two concrete subtargets are now available:

1. **constant-\(\lambda\) carrier:** prove it has target-scale physical occupancy or exactify it using the fixed natural transition labels;
2. **varying-\(\lambda\) sector:** combine the nontrivial q-transition label
   \[
   \omega_r\ne1
   \]
   with the literal p-B09 holonomy before any positive square, seeking a genuine two-prime mixed operator.

No denominator is frozen, no B09 variable is replaced, and the q-character is not confused with the p-character.

**Main scalar theorem remains OPEN.**
