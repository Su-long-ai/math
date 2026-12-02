# B07 checkpoint 10 — exact three-edge prediction and the hot-divisor boundary

**Status: PROVED structural conversion and weighted external reuse; the hot-divisor and cross-witness interfaces remain OPEN.** This identifies exactly what the native three-edge path contributes to the two-block problem. It is not a two-q-chord block with subtotal t, and it does not close the unrestricted eighth.

## 0. Source pins

- B07 layer/path checkpoint: `auxiliary/B07/checkpoints/many-exact-layers-and-external-turn-reuse.md`, branch commit `a1b0da35c13f9bf7a1bd437e036776637f433e3d`.
- Native prescribed-turn construction: `notes/support-native-prescribed-turn-modulus.md`, blob `14bded3bd3deab89bde57086443f4381e019337a`.
- Oriented path decoder and alternating signs: `notes/support-oriented-midpoint-path-code.md`, blob `bb163e506970d97ab7316d425bcce661627fdb76`.
- Small-prime curved packet: `notes/support-global-curved-score-packet.md`, blob `9f1fc5966b9ac3c2d42eed6d009ac0f4b9df1305`.

Only this B07 checkpoint and its regression are added on the owned branch.

## 1. Exact native three-edge geometry

Write three consecutive native records in their stored left-to-right orientation as
\[
r_1=(X_1,X_2,a_1,b_1),\qquad
r_2=(X_3,X_2,a_2,b_2),\qquad
r_3=(X_3,X_4,a_3,b_3).
\]
Every native record has the same exact level
\[
P(x)-P(y)-P(a)+P(b)=t\ne0.
\]
The graph path traverses the middle record backwards. Its traversal-labelled form is
\[
(X_1,X_2,a_1,b_1),\quad
(X_2,X_3,b_2,a_2),\quad
(X_3,X_4,a_3,b_3),
\]
so the traversal levels are exactly \(+t,-t,+t\). The ten physical roots
\[
X_1,X_2,X_3,X_4,a_1,b_1,a_2,b_2,a_3,b_3
\]
are distinct on a clean path.

The two outer native records \(r_1,r_3\) are therefore a genuine eight-root scalar collision at level t:
\[
\boxed{
P(X_1)+P(b_1)+P(X_4)+P(a_3)
=
P(X_2)+P(a_1)+P(X_3)+P(b_3).
}
\tag{1}
\]
All eight roots in (1) are distinct. The middle record \(r_2\) is a third genuine four-root record at the same native level t; it shares the graph root \(X_2\) with \(r_1\) and \(X_3\) with \(r_3\), while \(a_2,b_2\) are its private companion roots.

The two actual turn increments are
\[
\boxed{
D_1=P(b_1)-P(b_2),\qquad
D_2=P(a_2)-P(a_3).
}
\tag{2}
\]
They are nonzero, divisible by the prescribed turn modulus m, and units modulo the native prime \(p_0\). The exact oriented path identity is
\[
\boxed{
t=D_1+D_2+R,\qquad
R=P(X_1)-P(X_4)-P(a_1)+P(b_3).
}
\tag{3}
\]
Here R is another actual two-chord subtotal on four of the path roots; it is not assumed nonzero. Equation (3) is the precise three-edge prediction. It must not be misreported as two m-chords alone having subtotal t: unless \(m\mid t\), the residual R is essential.

For fixed signed \((D_1,D_2)\), the existing two-increment decoder gives only \(M^{o(1)}\) physical ten-root paths. Thus a vertex-disjoint family of \(n^{\gamma_1-o(1)}\) paths realizes at least \(n^{\gamma_1-o(1)}\) distinct ordered increment pairs, with the same \((p_0,t,T,\eta)\) provenance.

## 2. Weighted external reuse is a weighted three-edge prediction theorem

Fix one native exact level t, one permitted m, and one good small-prime label \(p_s\) when such a label is available. Let \(\mathcal Q_{t,p_s,m}\) be the vertex-disjoint ten-root path family from the preceding checkpoint, with
\[
|\mathcal Q_{t,p_s,m}|\gg n^{\gamma_1-o(1)}.
\]
Every path carries (1)–(3), and both increments are m-divisible and \(p_0\)-units.

Let \(\mathcal B_t\) be any family of actual eight-root collisions at the same exact level t, with arbitrary nonnegative weights \(w_B\). Since the paths are pairwise vertex-disjoint, at most eight paths meet the eight roots of a fixed B. Consequently
\[
\boxed{
\sum_{B\in\mathcal B_t}w_B
\#\{Q\in\mathcal Q_{t,p_s,m}:V(Q)\cap V(B)=\varnothing\}
\ge (|\mathcal Q_{t,p_s,m}|-8)\sum_Bw_B.
}
\tag{4}
\]
This is stronger than merely finding one external path: it supplies a power-sized family of external three-edge predictions for every weighted eight-root object on the same exact layer. All ten roots of each selected path are outside B; its two turn chords are therefore genuinely external contacts, not reorderings of B's original eight roots.

The small-prime curved packet and the high-prime native graph are still different carriers. Formula (4) transfers to its eight-root objects only after their exact level t is shown to lie in the native level set.

## 3. Hot-divisor negative control

The independent-prime averaging in the preceding checkpoint proves that all but \\(O(n^\\eta)\\) primes in an independent bank are good for a fixed native layer and m. It does not certify one of the \\(O(1)\\) primes \\(p_s\\) dividing that particular t.

The finite native fixture already shows why no unconditional local statement is possible. For
\\[
P(X)=X^3,\\quad p_0=101,\\quad t=187759=11\\cdot13^2\\cdot101,
\\]
the published ten-root path for prescribed \\(m=11\\) has
\\[
D_1=1896642,\\qquad D_2=908424.
\\]
Both are divisible by the hot divisor 11 of t, while both are units modulo 101. Thus the native-prime unit conclusion does not imply that a small divisor of t is a unit on the external turns. This is a finite exact countercontrol, not an asymptotic obstruction.

There is also an exponent warning against the simplest root-class argument. For distinct primes \\(p_s,m\\), a fixed value of P modulo \\(p_sm\\) has at most nine root classes modulo \\(p_sm\\), so it contains at most
\\[
O\\!\\left(1+\\frac{M}{p_sm}\\right)
=n^{1-\\delta/2-\\gamma_1+o(1)}
\\]
physical roots when \\(p_s\\asymp n^{1+\\delta/2}\\) and \\(m\\asymp n^{\\gamma_1}\\). When the native and small-prime constructions use the same excess parameter \\(\\delta=\\Delta\\), the current \\(\\gamma_1\\le\\Delta/4\\) gives
\\[
1-\\delta/2-\\gamma_1\\ge1-3\\delta/4\\ge1-\\delta+\\gamma_1>\\gamma_1
\\]
for every fixed \\(\\delta<1\\). Thus one residue class can still hold more roots than the entire \\(n^{\\gamma_1-o(1)}\\) vertex-disjoint path family. This is only a capacity audit, not a construction of a hot family; it shows that ambient root occupancy alone cannot rule one out. A successful hot-divisor argument must use the exact \\( (p_0,t,T,\\eta) \\) record incidence.

## 4. Exact-level overlap is not a cardinality consequence

Before the final global packet selection, the raw three-way inverse has at least \\(n^{1+\\delta-o(1)}\\) popular exact levels. Indeed its filtered pair-difference energy is \\(\\gg n^{5+\\delta-o(1)}\\), the total pair-difference multiplicity is at most \\(n^4\\), and each level has multiplicity at most \\(n^2\\). The final frozen curved-score packet, however, only explicitly retains its selected finite shift clique and its associated pairwise levels. The native argument gives
\\[
|\\mathcal L_{\\rm native}|\\ge n^{1+\\Delta/2-o(1)}.
\\]
Neither result currently supplies a lower bound for
\\[
\\sum_{t\\in\\mathcal L_{\\rm native}}W_{\\rm small}(t).
\\]

The two carriers are not currently proved to use the same extracted root/score core, so they cannot yet be placed inside one common small difference support. Even under the stronger hypothetical that both level sets lie in one common support \\(D=2S-2S\\) with \\( |D|\\le n^{3-\\Delta/2+o(1)}\\), their separate cardinality lower bounds are much smaller than this ambient upper bound and do not force an intersection. The required result is a weighted exact-level overlap, not a comparison of two unweighted cardinalities.

## 5. Next discriminating tests

1. For a fixed native t, attack the specific divisors \(p_s\mid t\): bound the number of actual three-edge paths for which both increments in (2) are also divisible by \(p_s\), retaining the exact \((p_0,t,T,\eta)\) selectors. The m=11 fixture is the mandatory local negative control.
2. Try to rerun the small-prime root/value/derivative injection *inside one fixed native \((p_0,t,T,\eta)\) cell*, rather than independently selecting a second carrier. The target is a power-sized p_s-injective subfamily of its actual records, or a genuine hot-root obstruction.
3. If that fails, build a joint level-incidence estimate for \(W_{\rm small}(t)\) on \(\mathcal L_{\rm native}\); do not infer overlap from the two separate support-size bounds.

The unrestricted scalar eighth remains OPEN.
