# C02 checkpoint — on a root-private weighted theta, every fixed-edge return book is paid by the arm l2 mass

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted fixed-edge-book bound for the current fixed-order return theta. This removes the high fixed-edge branch whenever the weighted off-diagonal arm mass has a fixed-power coherence excess. Scalar eighth remains OPEN on the resulting edge-disjoint / higher-return aggregation branch.

Let
\[
F_1,\ldots,F_L
\]
be the arms of a conflict-free common-boundary theta, with arbitrary
nonnegative physical arm weights
\[
w_i\ge0.
\]

Assume the theta is root-private in the standard A05/C01 sense: distinct
arms share only the two common graph boundary roots and **no physical B04
edge**.

Put
\[
W=\sum_iw_i,
\qquad
Q=\sum_iw_i^2.
\tag{1}
\]

Let
\[
\mathcal R\subset\{(i,j):i\ne j\}
\]
be **any** selected ordered family of return words, with the genuine product
pair weight
\[
w_iw_j.
\]

For one physical edge \(e\), define its return-book load
\[
L_{\mathcal R}(e)
=
\sum_{\substack{(i,j)\in\mathcal R:\\
e\in F_i\cup F_j}}
w_iw_j.
\tag{2}
\]

Then
\[
\boxed{
\max_eL_{\mathcal R}(e)
\le
2W\sqrt Q.
}
\tag{3}
\]

The estimate is completely independent of:

- the return order \(m\);
- the return colour;
- the B09 phase;
- the determinant tuple;
- the selected \(B_h\) block.

It uses only physical edge-disjointness of the theta arms and the actual arm
weights.

Now insert C01's weighted first-difference theorem.  If a fixed return order
\(m\) carries mass
\[
P_m
\ge
\frac1{16}(W^2-KQ),
\qquad
K=M^{o(1)},
\tag{4}
\]
and the off-diagonal branch has a fixed-power coherence gap
\[
\boxed{
W^2
\ge
n^\varepsilon KQ
}
\tag{5}
\]
for some fixed \(\varepsilon>0\), then
\[
\boxed{
\frac{\max_eL_{\mathcal R_m}(e)}
{P_m}
\le
n^{-\varepsilon/2+o(1)}.
}
\tag{6}
\]

Hence the **power-large fixed physical edge book cannot be the dominant
m=5 branch**.

Equivalently:

\[
\boxed{
\text{either }W^2\le n^\varepsilon KQ
\text{ (full-jet / arm-l2 concentration),}
}
\]
or
\[
\boxed{
\text{every fixed-edge return book is polynomially light.}
}
\]

On the second branch the weighted prefix-load greedy argument automatically
extracts a polynomial family of pairwise physical-edge-disjoint return
words.

Thus C01's current fixed-edge-book alternative is not an additional
independent obstruction once the return words already come from a
root-private weighted theta.

---

## 1. One physical edge identifies one arm

Fix a physical B04 edge
\[
e.
\]

Because different theta arms are physically edge-disjoint, there is at most
one index
\[
i(e)
\]
such that
\[
e\in F_{i(e)}.
\tag{7}
\]

If no arm contains \(e\), then
\[
L_{\mathcal R}(e)=0.
\]

Otherwise put
\[
i=i(e).
\]

Every return word in \(\mathcal R\) containing \(e\) must have one of the
two forms
\[
(i,j)
\qquad\text{or}\qquad
(j,i).
\tag{8}
\]

There is no third prefix-replication mechanism: the same physical edge
cannot occur in a different arm.

---

## 2. Exact star bound

Using (8),
\[
\begin{aligned}
L_{\mathcal R}(e)
&\le
\sum_{j\ne i}w_iw_j
+
\sum_{j\ne i}w_jw_i\\
&\le
2w_iW.
\end{aligned}
\tag{9}
\]

Since
\[
w_i\le\max_jw_j\le\sqrt{\sum_jw_j^2}=\sqrt Q,
\]
\[
\boxed{
L_{\mathcal R}(e)
\le
2W\sqrt Q.
}
\tag{10}
\]

Taking the maximum over \(e\) proves (3).

This bound remains valid after arbitrarily thinning the ordered arm-pair
family \(\mathcal R\).

---

## 3. Apply the weighted first-difference decomposition

C01 proves that a fixed full \(J_{17}\)-jet cell has physical arm
multiplicity
\[
K=M^{o(1)}.
\]

Consequently the total same-full-jet pair mass is at most
\[
KQ.
\]

The exact weighted first-difference identity then gives some fixed order
\[
m\in[2,17]
\]
whose pair mass obeys
\[
\boxed{
P_m
\ge
\frac1{16}(W^2-KQ).
}
\tag{11}
\]

This is the genuine reciprocal-row weighted pair mass, not an unweighted
arm count.

---

## 4. Fixed-power coherent branch

Assume (5):
\[
W^2\ge n^\varepsilon KQ.
\]

Then
\[
KQ
\le
n^{-\varepsilon}W^2,
\]
so
\[
P_m
\ge
\frac1{16}
(1-n^{-\varepsilon})W^2
\ge
\frac1{32}W^2
\tag{12}
\]
for large \(n\).

Also
\[
\sqrt Q
\le
\frac{W}{\sqrt K\,n^{\varepsilon/2}}
\le
Wn^{-\varepsilon/2+o(1)}.
\tag{13}
\]

Combining (3), (12), (13),
\[
\frac{\max_eL_{\mathcal R_m}(e)}{P_m}
\le
64
\frac{\sqrt Q}{W}
\le
\boxed{
n^{-\varepsilon/2+o(1)}.
}
\tag{14}
\]

This proves (6).

---

## 5. Edge-disjoint return packing

A return word formed from two length-\(k\) arms uses at most
\[
2k
\]
physical B04 edges.

The weighted prefix-load greedy proof works verbatim with \(2k\) in place
of \(4\).

Let
\[
\Lambda
=
\max_eL_{\mathcal R_m}(e).
\]

Greedily select one remaining return word and delete all words sharing any
of its physical edges.

At one step the deleted pair mass is at most
\[
2k\Lambda.
\]

Therefore the number \(N_{\rm pack}\) of retained pairwise physical-edge
disjoint return words satisfies
\[
\boxed{
N_{\rm pack}
\ge
\frac{P_m}{2k\Lambda}.
}
\tag{15}
\]

Using (14),
\[
\boxed{
N_{\rm pack}
\ge
n^{\varepsilon/2-o(1)}
}
\tag{16}
\]
for fixed path length \(k\).

Thus the coherent branch automatically yields a polynomial edge-disjoint
return packing.

No separate fixed-edge-book theorem is needed.

---

## 6. The complementary l2-concentrated branch

If (5) fails, then
\[
W^2
<
n^\varepsilon KQ.
\tag{17}
\]

This is not a fixed-edge-book obstruction.

It says the arm mass is already concentrated in the full-jet / \(\ell^2\)
sense:
\[
\boxed{
Q
>
n^{-\varepsilon}K^{-1}W^2.
}
\tag{18}
\]

C01's weighted first-difference theorem isolates precisely this alternative:
large \(Q\) means a small number of full \(J_{17}\)-jet cells / heavy
physical arms carry a polynomial fraction of the mass, and the fixed full
jet has only subpower physical fibre.

So the two branches are now cleanly separated:

1. **arm-l2 concentration** — charge through the existing full-jet fibre /
   heavy-arm inverse;
2. **off-diagonal coherence** — fixed-edge books are polynomially light and
   a large edge-disjoint return packing exists.

There is no third high-book branch.

---

## 7. Relation to the m=5 colour-placement results

The prefix-side structural colour \(V_2\) is already paid by
\`c02-m5-v1-only-two-sheet-closing.md\`:
one fixed physical prefix supports at most two \(V_2\) colours.

The present theorem pays the opposite fixed-edge replication on the
root-private theta **at the weighted arm-pair level**.

Thus, once the proof reaches the weighted fixed-order theta, the original
two-sided prefix-synthesis obstruction has been reduced to:

- a constant/subpower prefix-colour copy;
- a polynomially light fixed-edge star;
- or the pre-existing arm-\(\ell^2\)/full-jet concentration branch.

This is the strongest purely deterministic placement statement available
without inventing a \(V_2\) Fourier projector.

---

## 8. What remains

Equation (16) provides many physical-edge-disjoint m=5 return words.

It does not by itself turn their structural \(V_2\) colours into an
orthogonal spectral family.

The next legitimate question is therefore on the edge-disjoint packing:

> can the actual native/B09 signed coefficient, determinant/full-jet state,
> or higher Heisenberg return coordinate control the coherent sum of these
> pairwise physically disjoint words?

The fixed-edge-book issue itself is paid.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
