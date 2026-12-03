# C04 checkpoint 51 — the graph-voltage pole lane is constant-degree on fixed rows

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact-\(t\) record-operator bound for the dense \(j=q\) chart-failure lane. Scalar eighth remains OPEN only through the already-known harmonic-row load / finite graph-voltage lane.

The original checkpoint 50 attempted to transfer CP48 directly to the new independent private fans; that arithmetic specialization has now been retracted. The present theorem does not use it.

Independently, one genuine CP47 chart failure can be analyzed directly on the actual fixed-row exact-(t) record operator: the equal-gap pole (j=q).

The only CP47 denominator failure which can plausibly carry a large physical family is
\[
j=q,
\]
where the source and target chord gaps agree and the literal graph voltage
\[
W_{\rm gr}(c,d)=\frac{(a-x)(G-D)}{j-q}
\]
has a pole.

This checkpoint shows that the \(j=q\) lane should **not** be deleted or paid by a density argument.

Once the genuine original source/target score rows are retained, it is a constant-degree bipartite graph. In the exact-\(t\) record Hadamard compression this gives a stronger row-block norm
\[
\boxed{
\|\mathcal A^{\rm pole}_{g,h,t}\|_{2\to2}
\le
M^{o(1)}
\frac{1}{n^2\sqrt{N_gN_h}}.
}
\tag{1}
\]

Consequently its global row synthesis obeys
\[
\boxed{
\|\mathcal A^{\rm pole}_{t}\|_{2\to2}
\le
M^{o(1)}
n^{-2}
H_p(t),
\qquad
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}.
}
\tag{2}
\]

Thus:

- if \(H_p(t)\le n^{1+o(1)}\), the whole graph-voltage pole lane is already at the desired \(n^{-1+o(1)}\) operator scale;
- if \(H_p(t)\) is larger, it reduces **exactly** to the harmonic-row inverse already isolated by C03/C06/C08.

There is no separate “generic crossed-edge density” obstruction coming from \(j=q\).

---

## 1. Fixed gap inside one cubic score row has degree at most two

Work with
\[
P_\kappa(X)=X^3+\kappa X
\]
over a retained good first prime \(p>3\).

For a chord
\[
c=(x,y)
\]
write
\[
j=x-y
\]
and
\[
G(c)=P_\kappa(x)-P_\kappa(y).
\]

On a nonzero-gap chord,
\[
y=x-j,
\]
so
\[
\begin{aligned}
G(c)
&=
P_\kappa(x)-P_\kappa(x-j)\\
&=
j\bigl(
3x^2-3jx+j^2+\kappa
\bigr).
\end{aligned}
\tag{3}
\]

Fix

- one nonzero gap \(j\);
- one original nonzero score row \(g\).

Then \(G(c)=g\) becomes
\[
3j x^2-3j^2x+j(j^2+\kappa)-g=0.
\tag{4}
\]

Because \(p>3\) and \(j\ne0\), (4) is a genuine quadratic in \(x\).

Hence
\[
\boxed{
\#\{c:G(c)=g,\ x-y=j\}\le2.
}
\tag{5}
\]

The same statement holds for every target row \(h\).

Therefore, between two fixed score rows \(g,h\), the equal-gap crossed-edge graph
\[
\mathcal E^{=}_{g,h}
=
\{(c,d):G(c)=g,\ G(d)=h,\ j(c)=j(d)\}
\]
has
\[
\boxed{
\Delta(\mathcal E^{=}_{g,h})\le2
}
\tag{6}
\]
on both bipartite sides.

This is deterministic and uses no character or voltage.

---

## 2. Equal-gap quotient phase also has a removable closed form

Although it is not needed for the operator bound below, the physical one-character phase becomes especially simple on this pole lane.

Write
\[
d=(a,v),
\qquad
v=a-j.
\]

The literal B09 quotient phase is
\[
\theta(c,d)=
\frac{
(P(a)-P(x))
\bigl[j^2R(a,v)-G\,j\bigr]
}{
jG\bigl[(a-x)R(v,y)-(v-y)R(a,x)\bigr]
},
\]
with
\[
R(u,v)=u^2+uv+v^2+\kappa.
\]

Using
\[
y=x-j,\qquad v=a-j,
\]
one obtains the exact factorisations
\[
j^2R(a,v)-Gj
=
3j^2(a-x)(a+x-j),
\]
and
\[
(a-x)R(v,y)-(v-y)R(a,x)
=
-3j(a-x)(a+x-j).
\]

After cancellation,
\[
\boxed{
\theta(c,d)
=
-\frac{P(a)-P(x)}{G}.
}
\tag{7}
\]

Thus, on the nonzero-phase part of the equal-gap lane,
\[
\boxed{
\text{fixed source }c
+\text{ fixed }\theta=T
+\text{ }j(d)=j(c)
\Longrightarrow
\le3
\text{ target chords}
}
\tag{8}
\]
across all target boundaries, because
\[
P(a)=P(x)-TG
\]
is cubic and \(v=a-j\) is then fixed.

So even at the graph-voltage pole the existing physical Mellin character remains algebraically nondegenerate.

---

## 3. Insert the pole lane into the exact-\(t\) record Hadamard compression

Use C01's exact-\(t\) matching decomposition.

For one original row \(g\), the exact-\(t\) record relation
\[
\mathcal E_g(t)
\]
decomposes into
\[
D=M^{o(1)}
\]
partial matchings. Likewise for row \(h\).

Fix one source matching colour \(\sigma\) and one target matching colour \(\tau\).

A source record is
\[
q=(c,\sigma(c)),
\]
and a target record is
\[
r=(d,\tau(d)).
\]

The genuine two-leg record matrix is a Hadamard product
\[
A_{\sigma,\tau}(c,d)
=
M(c,d)\,
L(\sigma(c),\tau(d)),
\tag{9}
\]
with each single-leg scalar amplitude bounded by
\[
\alpha_{g,h}
=
\frac1{n(N_gN_h)^{1/4}}.
\tag{10}
\]

Hence every record entry has modulus at most
\[
\alpha_{g,h}^2
=
\frac1{n^2\sqrt{N_gN_h}}.
\tag{11}
\]

Suppose the **first** crossed leg lies on the graph-voltage pole:
\[
j(c)=j(d).
\]

By (6), for fixed \(c\) there are at most two possible \(d\), and for fixed \(d\) at most two possible \(c\).

Therefore the support of the full Hadamard matrix (9) also has row and column degree at most two, regardless of the second leg.

The Schur bound gives
\[
\boxed{
\|A_{\sigma,\tau}^{\rm pole}\|_{2\to2}
\le
2\alpha_{g,h}^2
=
\frac{2}{n^2\sqrt{N_gN_h}}.
}
\tag{12}
\]

The same argument applies if the **second** crossed leg is the equal-gap one, because \(\sigma,\tau\) are injective partial matching maps.

Taking the union of the two pole events costs only an absolute factor.

Summing the
\[
D^2=M^{o(1)}
\]
matching-colour pairs yields
\[
\boxed{
\|\mathcal A^{\rm pole}_{g,h,t}\|_{2\to2}
\le
M^{o(1)}
\frac1{n^2\sqrt{N_gN_h}}.
}
\tag{13}
\]

All physical phases, endpoint-disjoint deletions, A02/B03 codes and row gauges are harmless unit-modulus factors or deletions.

This proves (1).

---

## 4. Global row synthesis is exactly harmonic load

Let
\[
\mathcal G_t
=
\{g:C_g(t)>0\}
\]
and put
\[
u_g=N_g^{-1/2}.
\]

The scalar majorant for the block norms (13) is
\[
B_{g,h}
=
M^{o(1)}
n^{-2}u_gu_h.
\tag{14}
\]

Use the operator-valued Schur test with weights
\[
p_g=u_g.
\]

Then
\[
\frac1{p_g}
\sum_h B_{g,h}p_h
=
M^{o(1)}
n^{-2}
\sum_h u_h^2
=
M^{o(1)}
n^{-2}
H_p(t),
\tag{15}
\]
and the same bound holds for columns.

Therefore
\[
\boxed{
\|\mathcal A^{\rm pole}_{t}\|_{2\to2}
\le
M^{o(1)}
n^{-2}
H_p(t).
}
\tag{16}
\]

This is (2).

---

## 5. Consequence for the new private same-carry fans

Checkpoint 50 had left “CP47-clean crossed-edge density” as a possible hypothesis.

Equation (16) removes the only dense denominator failure that cannot simply be treated as a finite exceptional menu:

\[
\boxed{
j=q
\quad\text{is not a density obstruction.}
}
\]

It is an operator-sparse lane.

Hence the new same-carry private fans split naturally into:

1. **finite graph-voltage lane** \(j\ne q\): use CP47/48 and checkpoint 50's physical \((H_{\rm gr},Q_{\rm phys})\) matching-cover energy;
2. **graph-voltage pole lane** \(j=q\) on either crossed leg: use (16).

The usual zero-phase / zero-denominator B09 lanes remain on their already-separated branches; this checkpoint does not re-open them.

---

## 6. Exact remaining obstruction

For the pole lane, the only global quantity left is
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

This is exactly the harmonic-row load already isolated independently by C03's two-port Hilbert–Schmidt theorem and C06/C08's hard-level inverse.

Therefore C04 should **not** spend another pass proving density of finite graph-voltage edges merely to avoid \(j=q\).

The next live C04 task is the finite-voltage weighted synthesis from checkpoint 50:

- either the private fan has polynomial effective weighted size and the \((H_{\rm gr},Q_{\rm phys})\) collision gains a fixed power;
- or its natural mass is row-concentrated, which is already the harmonic-row inverse branch.

No new local chart theorem is needed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
