# Adversarial closure verifier — prime-name entropy collapses to exact rational-direction entropy

**Audited main:** \`6f4ee8bbd60a533a17164ab74b234fac13d524a4\`.

**Status:** proved a quantitative guardrail for the latest two-row secant CRT and repeated-quadratic suppliers. This does **not** prove the scalar eighth estimate. It sharpens the remaining global-pricing problem:

> At any fixed polynomial prime scale, the actual prime-name vector and the exact rational direction it decodes have the same combinatorial entropy up to a constant factor, for fixed projection count.

Thus the remaining entropy is physical **secant/ratio entropy**, not an independent prime-selection entropy.

The exact receiver also forces dense physical rosters to have *many* rational directions. A closure strategy whose only goal is to prove a very short direction menu is therefore pointed the wrong way on the hard dense branch.

All statements below preserve the actual rows and the fixed global projection tuple.

---

## 1. Two-row secant notation

For a genuine row write

\[
d=a+v-b-u,\qquad
Q=a^2+v^2-b^2-u^2,\qquad
\rho=\frac Qd.
\]

For two genuine rows \(R,R'\), on the nonvertical branch \(d,d',d-d'\ne0\), put

\[
D=Qd'-Q'd,\qquad
C_1=dd'(d-d').
\]

The exact projective secant read by the latest supplier is

\[
\sigma=\frac{D}{C_1}
=\frac{\rho-\rho'}{d-d'}.
\tag{1}
\]

The supplier fixes once and for all a bounded tuple of distinct integer projections

\[
\lambda_1,\ldots,\lambda_J
\]

and attaches distinct real primes \(q_j\asymp P\) satisfying

\[
q_j\mid D+\lambda_j C_1\ne0,
\qquad
q_j\nmid C_1.
\tag{2}
\]

The product of the \(q_j\)'s is large enough to decode \(\sigma\) exactly.

---

## 2. Conditional on the exact secant, every prime name divides a fixed low-height integer

Write the exact reduced fraction

\[
\sigma=\frac AB,\qquad \gcd(A,B)=1.
\tag{3}
\]

Because \(D/C_1=A/B\), there is a nonzero integer \(g\) with

\[
D=gA,\qquad C_1=gB.
\tag{4}
\]

For a genuine attached name \(q_j\), (2) gives

\[
q_j\mid g(A+\lambda_jB).
\tag{5}
\]

But \(q_j\nmid C_1=gB\). Hence \(q_j\nmid g\) and \(q_j\nmid B\). Therefore

\[
\boxed{q_j\mid A+\lambda_jB.}
\tag{6}
\]

The nonzero condition in (2) implies \(A+\lambda_jB\ne0\).

So after the exact rational secant is fixed, the \(j\)-th prime name is not a free selector: it is a prime divisor in the prescribed dyadic bank of one fixed nonzero polynomial-height integer.

---

## 3. Fixed polynomial prime scale gives only \(O(1)\) names per projection

Suppose

\[
q_j\in[P,2P],\qquad P\ge n^{c_0}
\tag{7}
\]

for a fixed \(c_0>0\), while all physical heights and fixed \(\lambda_j\)'s are polynomial in \(n\). Then for some fixed \(C_0\),

\[
|A+\lambda_jB|\le n^{C_0}.
\tag{8}
\]

If a nonzero integer \(N\) of size at most \(n^{C_0}\) has \(k\) distinct prime divisors in \([P,2P]\), then

\[
P^k\le |N|\le n^{C_0},
\]

hence

\[
k\le \frac{C_0\log n}{\log P}\le \frac{C_0}{c_0}.
\tag{9}
\]

Combining (6) and (9),

\[
\boxed{
\#\{q_j\asymp P:\ q_j\text{ compatible with fixed }\sigma,\lambda_j\}
=O_{C_0,c_0}(1).
}
\tag{10}
\]

Since \(J\) is fixed,

\[
\boxed{
\#\{\mathbf q=(q_1,\ldots,q_J)\text{ compatible with fixed }\sigma\}
=O_{J,C_0,c_0}(1).
}
\tag{11}
\]

Allowing \(n^{o(1)}\) dyadic scales changes this only to \(n^{o(1)}\).

---

## 4. Conversely the actual vector decodes the exact secant

The latest main theorem proves the reverse direction: with the global \(\lambda\)-tuple fixed and \(J\) above the determinant-height threshold, the actual prime vector \(\mathbf q\) determines

\[
\sigma=D/C_1
\tag{12}
\]

exactly by CRT/rational reconstruction.

Therefore, on any finite genuine physical family at one fixed prime scale, if

\[
\mathcal V=\{\text{observed prime vectors}\},
\qquad
\mathcal S=\{\text{observed exact secants}\},
\]

then

\[
\boxed{
|\mathcal S|\le |\mathcal V|\le C^J|\mathcal S|
}
\tag{13}
\]

for a fixed model constant \(C\).

Equivalently, for a random observed physical pair,

\[
H(\mathbf q)=H(\sigma)+O_J(1),
\tag{14}
\]

because \(\sigma\) is a function of \(\mathbf q\) and the conditional support of \(\mathbf q\) given \(\sigma\) is \(O_J(1)\).

Thus the latest two-row supplier has already removed essentially all prime-name entropy conditional on the true secant.

The missing global price is the entropy of \(\sigma\) itself.

---

## 5. The same collapse holds for the repeated-quadratic own-name vector

For one genuine row the repeated-quadratic supplier attaches primes

\[
p_j\asymp P,\qquad
p_j\mid Q+\lambda_jd\ne0,\qquad
p_j\nmid d.
\tag{15}
\]

Write the exact reduced row ratio

\[
\rho=\frac Qd=\frac AB.
\tag{16}
\]

Then \(Q=gA,d=gB\) for some nonzero \(g\), and the same argument gives

\[
\boxed{p_j\mid A+\lambda_jB.}
\tag{17}
\]

At a fixed polynomial scale there are only \(O(1)\) choices for every \(p_j\), hence only \(O_J(1)\) own-name vectors for a fixed exact \(\rho\).

Conversely the main repeated-quadratic decoder recovers \(\rho\) exactly from the vector. Therefore

\[
\boxed{
|\{\text{own-name vectors}\}|
\asymp_J
|\{\text{exact }\rho\text{-values}\}|
}
\tag{18}
\]

up to a fixed constant factor at one scale.

So the multi-prime entropy branch is likewise an exact-rational-ratio problem after the supplier is installed.

---

## 6. Exact receiver forces large secant menus on dense pair graphs

The main secant note proves a fixed exact receiver: at fixed nonzero \(t\), any nonvertical affine line in the \((d,\rho)\)-plane of allowed polynomial height contains at most \(L=n^{o(1)}\) genuine private rows.

Fix one genuine base row \(R=(d,\rho)\). Prescribing one exact secant \(\sigma\) forces every companion \(R'=(d',\rho')\) onto

\[
\rho'=\sigma d'+(\rho-\sigma d).
\tag{19}
\]

Hence one exact secant contains at most \(L\) genuine companions of a fixed base row.

Let \(G=(V,E)\) be any directed physical pair graph inside one fixed-\(t\) roster and let

\[
\Sigma(R)=\{\sigma(R,R'):(R,R')\in E\}.
\]

Then

\[
\deg^+(R)\le L|\Sigma(R)|,
\]

so

\[
\boxed{
|\Sigma(R)|\ge \frac{\deg^+(R)}L.
}
\tag{20}
\]

Summing,

\[
\boxed{
\sum_{R\in V}|\Sigma(R)|\ge \frac{|E|}{L}.
}
\tag{21}
\]

This is a lower bound on rational-direction complexity, not an upper bound.

---

## 7. Dense hard rosters are direction-broad

If a retained roster has \(U\) rows and a subpower fraction of its full square survives,

\[
|E|\ge U^2/L_0,\qquad L_0=n^{o(1)},
\tag{22}
\]

then (21) gives average secant support

\[
\frac1U\sum_R|\Sigma(R)|
\ge
\frac{U}{LL_0}.
\tag{23}
\]

On the hard dyads of the current supplier,

\[
U\ge n^{1+\delta-o(1)}.
\]

Therefore any such dense retained pair graph has

\[
\boxed{
\text{average secant menu per row}
\ge n^{1+\delta-o(1)}.
}
\tag{24}
\]

In particular, an \(n^{1+o(1)}\) menu cannot cover this dense branch.

This is consistent with main's observation that an \(n^{1+o(1)}\) menu would pay the target. The verifier point is that the exact receiver makes such a short menu structurally impossible on a genuinely dense hard roster.

The useful theorem must charge the broad secant family.

---

## 8. Row weights: what is and is not proved

Equations (20)--(24) are physical-support statements. They do not replace original reciprocal-row weights by uniform counting.

For a dyadic edge-weight class

\[
\omega\le w_e<2\omega
\]

let

\[
W_R=\sum_{e\text{ out of }R}w_e.
\]

Then

\[
W_R<2\omega\,\deg^+(R)\le 2\omega L|\Sigma(R)|,
\]

hence

\[
\boxed{
|\Sigma(R)|\ge \frac{W_R}{2\omega L}.
}
\tag{25}
\]

Summing the dyadic class,

\[
\boxed{
\sum_R|\Sigma(R)|\ge \frac{W}{2\omega L}.
}
\tag{26}
\]

Without such a regularization or another maximum-edge-weight bound, a weighted mass cannot be converted to support count for free.

---

## 9. Abstract incidence sharpness

The latest incidence branch correctly pays rich single ports and fixed bounded-degree algebraic carriers. Those facts alone cannot price a generic broad secant family.

Fix any constant degree \(D\), and put

\[
N_D=\binom{D+2}{2}.
\]

For every finite \(U\) one may choose \(U\) rational points in the plane in \(D\)-general position so that:

1. every line contains at most two selected points;
2. every nonzero polynomial curve of degree at most \(D\) contains at most \(N_D-1\) selected points.

Choose the points inductively outside the finitely many low-degree interpolation loci and previous pair-lines.

The complete pair graph then has \(\Theta(U^2)\) edges and every base point sees \(\Theta(U)\) different secants, while no bounded-degree curve is rich.

This is only an abstract incidence model, not a cubic physical counterexample. It proves the logical guardrail

\[
\boxed{
\text{bounded-degree curve thinness}
+
\text{bounded line fibres}
\not\Rightarrow
\text{global pair payment}.
}
\tag{27}
\]

A successful incidence closure must use an additional physical relation among the many secants, weighted cross-prime synchronization, or a genuinely global theorem charging the direction field.

---

## 10. Prime-scale audit

The entropy collapse is compatible with the actual prime scales.

The prime size enters only in:

1. the product threshold needed to reconstruct the exact rational direction;
2. the elementary divisor count (9).

Once \(P=n^{c_0+o(1)}\) with fixed \(c_0>0\), a larger bank does not create extra entropy for a fixed direction: only \(O(1)\) bank primes can divide the relevant low-height integer in one projection slot.

Therefore one must not count

\[
\#\{\text{bank primes}\}^J
\]

as the code menu after the exact secant is fixed.

Conversely, bank cardinality does not reduce the number of distinct exact secants.

---

## 11. Outer-record independence, projection order, and character gauge

The proof above uses only the actual two rows supplied by the current two-row CRT theorem. It does not identify the independent outer records in the CP20/B09 walk, copy one row into both operator ports, or move a projection before the physical pair is chosen.

Thus (13) is safe as a pair-code theorem.

It is not yet a Fourier coordinate of the signed closed walk.

Likewise no character or gauge is used above. The theorem survives every current character-gauge correction, but it also does not solve the positive-to-nonprincipal transfer.

In particular,

\[
\text{broad exact secant support}
\]

cannot be renamed

\[
\text{broad nonprincipal character support}
\]

without a physical intertwining theorem on the same outer records and in the declared projection order.

---

## 12. Consequence for the four current closure routes

### Global pricing

At fixed scale,

\[
\boxed{
\text{global prime-vector pricing}
\equiv
\text{global exact-secant pricing}
}
\]

up to fixed multiplicity. The hard branch is direction-broad, so the target is a weighted global theorem for many exact secants, not a short-menu lemma.

### Multi-prime entropy

The repeated-quadratic own-name entropy is the entropy of the exact row ratio \(\rho=Q/d\). Knowing that a vector decodes a row has exhausted the purely coding-theoretic content.

### Incidence

Existing single-port and bounded-degree-curve payments survive. The abstract general-position model shows why they do not automatically pay a two-dimensional field of record-dependent secants.

### Spectral / signed-to-positive transfer

The latest effective-support dichotomy survives. This note provides no spectral lower. It prevents the false composition

\[
\text{many exact rational directions}
\not\Rightarrow
\text{one coherent nonprincipal character}.
\]

A physical fixed-outer intertwiner remains necessary.

---

## 13. Verifier verdict

**PROVED**

1. At one polynomial dyadic prime scale, a fixed exact two-row secant admits only \(O_J(1)\) actual prime-name vectors.
2. The actual vector decodes that secant exactly.
3. Hence prime-vector entropy and exact-secant entropy agree up to \(O_J(1)\).
4. The same equivalence holds between repeated-quadratic own-name vectors and the exact row ratio \(\rho=Q/d\).
5. The fixed exact receiver forces at least \(\deg(R)/L\) distinct secants at every base row.
6. Dense hard rosters are necessarily secant-broad.

**FALSE SHORTCUTS**

\[
\boxed{
\text{many bank primes}
\Rightarrow
\text{huge independent prime-name entropy}
}
\]

and

\[
\boxed{
\text{dense hard roster}
\Rightarrow
\text{a short per-row secant menu should exist}.
}
\]

**LIVE P0**

Prove a theorem that charges broad exact rational directions with the original weights and actual outer records. Viable forms include:

- a weighted global secant-incidence bound;
- common-carrier cross-prime synchronization of the same direction field;
- a physical fixed-outer intertwiner from broad exact directions to the already-controlled signed operator;
- or an inverse theorem showing that failure of those bounds forces a paid characteristic-zero carrier.

The scalar eighth estimate remains open.
