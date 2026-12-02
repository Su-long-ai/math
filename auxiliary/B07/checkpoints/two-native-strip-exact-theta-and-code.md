# B07 checkpoint 12 — two-native strips give an exact two-level theta

**Status: exact two-level theta and branchwise endpoint-code transfer are proved; the global code-distribution estimate remains OPEN.** This is the requested audit of the fifth-threshold strip. It preserves both actual native levels and does not identify score differences with ordinary root gaps.

## 0. Source pins

- Fifth-threshold strip and endpoint trichotomy: \`notes/support-rooted-private-score-strip.md\`, blob \`5147ba38bbf221f902e32c9e9bd71d95a8a92b22\` on \`research/support-integration\`.
- B07 edge-disjoint externality: \`auxiliary/B07/checkpoints/edge-disjoint-cycle-weighted-externality.md\`.
- A05 oriented path code: \`notes/support-oriented-midpoint-path-code.md\`, blob \`bb163e506970d97ab7316d425bcce661627fdb76\`.
- B03 four-coordinate code: \`auxiliary/B03/checkpoint-03-four-coordinate-turn-code.md\`, blob \`f1e2e0645ba9f7b8211bd499d6c48951b169ddc1\`.
- Rooted supplied-curve resultant: \`notes/support-rooted-gap-tracker-resultant.md\`, blob \`fc2b7fd16e3028c5a33916616e851442064e964f\`.

All new files are confined to \`auxiliary/B07/\` on the owned branch.

## 1. Strip notation and the two fixed levels

Fix one rich anchor \((a,b_1,b_2)\). Its two actual native levels are
\[
t_1=a-b_1\ne0,\qquad t_2=a-b_2\ne0,\qquad t_1\ne t_2.
\]
For each selected row \(j\), write
\[
u_j=a-c_j,\qquad d_{ij}=b_i+c_j-a=c_j-t_i
\quad(i=1,2).
\]
Thus the three moving chord scores in row \(j\) are
\[
C_j=c_j,\qquad D_{1j}=d_{1j}=c_j-t_1,\qquad
D_{2j}=d_{2j}=c_j-t_2.
\]
Every score is represented by its one frozen actual ordered pair of physical roots. The strip's within-row twelve-root condition says the six chord objects
\(a,b_1,b_2,C_j,D_{1j},D_{2j}\) have pairwise disjoint physical endpoints.

The exact native and switched labels are
\[
p_i\mid t_i,\quad p_i\nmid u_j,\qquad
q_j\mid u_j,\quad q_j\nmid t_1t_2.
\]
The \(p_i\)-score-injective support is retained for the common \(C_j\) column in both native cells. Consequently \(C_j\not\equiv C_k\pmod{p_i}\) for \(j\ne k\), for each \(i\).

There is a third exact, nonzero level, but it is *derived* rather than a replacement for the two native levels:
\[
t_3=t_1-t_2=b_2-b_1=D_{2j}-D_{1j}\ne0.
\tag{1}
\]
In particular the two native levels remain separately visible throughout the construction.

## 2. Exact two-level theta for every pair of rows

Take two distinct rows \(j,k\), and put
\[
\Delta_{jk}=C_j-C_k=u_k-u_j.
\]
The translate identities give
\[
\boxed{\Delta_{jk}
=C_j-C_k
=D_{1j}-D_{1k}
=D_{2j}-D_{2k}.}
\tag{2}
\]
It is nonzero because the \(C_j\)'s are distinct. The retained \(p_i\)-injectivity gives
\[
p_1p_2\nmid\Delta_{jk}
\quad\text{and, more precisely,}\quad
p_i\nmid\Delta_{jk}\quad(i=1,2).
\tag{3}
\]

Regard each actual chord pair as one *chord-vertex*. An edge between two chord-vertices is their genuine four-root record, labelled by the exact difference of their chord scores. The six chord-vertices
\[
C_j,C_k,D_{1j},D_{1k},D_{2j},D_{2k}
\]
then give a theta with endpoints \(C_j,C_k\) and three internally disjoint paths:

\[
\begin{array}{c|c}
\text{path}&\text{successive exact edge levels}\\ \hline
C_j\to C_k&\Delta_{jk}\\
C_j\to D_{1j}\to D_{1k}\to C_k&
t_1,\ \Delta_{jk},\ -t_1\\
C_j\to D_{2j}\to D_{2k}\to C_k&
t_2,\ \Delta_{jk},\ -t_2
\end{array}
\tag{4}
\]

The two cycles obtained by pairing the direct path with either long path have exact level lists
\[
(t_i,\Delta_{jk},-t_i,-\Delta_{jk}),
\]
and the cycle formed by the two long paths has list
\[
(t_1,\Delta_{jk},-t_1,-t_2,-\Delta_{jk},t_2).
\]
All their signed sums vanish exactly. No modular proxy or approximate equality is involved.

The row-wise triangle \(C_j,D_{1j},D_{2j}\) also has edge levels \(t_1,t_2,t_3\). Thus the strip carries a simultaneous three-level incidence pattern, not a single-level family with its labels silently merged.

## 3. The two endpoint-trichotomy alternatives behave differently

### A. Common switched prime

If \(q_j=q_k=q\), then
\[
q\mid u_j,\ u_k,\ \Delta_{jk},
\qquad p_1p_2\nmid\Delta_{jk}.
\tag{5}
\]
In the trichotomy's common-\(q\) branch all six moving chord pairs in each row are private across rows. Therefore the theta in (4) is root-private at the chord-vertex level: distinct chord-vertices in the theta have disjoint physical endpoint pairs. The two native paths retain \(t_1,p_1\) and \(t_2,p_2\) separately.

This gives three genuine \(q\)-divisible records at the same exact level \(\Delta_{jk}\):
\[
(C_j,C_k),\quad(D_{1j},D_{1k}),\quad(D_{2j},D_{2k}).
\]
They have disjoint physical endpoints within each record, and the two \(p_i\)'s are units on that level. This is a useful same-level *three-record packet*, but it is not yet an A05 high-density cell: for a fixed \(\Delta\), the pairs \((j,k)\) with \(C_j-C_k=\Delta\) form a matching on the distinct \(C_j\)'s. The fixed-\(\Delta\) slice therefore has no cycle-rich graph.

### B. Common physical endpoint, distinct switched primes

If the trichotomy instead supplies one common moving physical root in a fixed slot and all \(q_j\)'s are distinct, (2) still holds and both native levels are still preserved. But \(q_j\) and \(q_k\) do **not** generally divide \(\Delta_{jk}\); only
\[
\Delta_{jk}=u_k-u_j=q_k m_k-q_j m_j
\tag{6}
\]
is forced. Treating either \(q_j\) as a divisor of \(\Delta_{jk}\) would be an invalid transfer.

The common-root slot determines which path in (4) is root-private:
- if the repeated root lies in the \(C_j\) slot, both \(D_1\) and \(D_2\) paths have private internal chord-vertices, while the two endpoint chord-vertices share one physical root;
- if it lies in the \(D_1\) slot, the \(D_2\) path is root-private;
- if it lies in the \(D_2\) slot, the \(D_1\) path is root-private.

Hence at least one of the two four-coordinate path codes below is root-private in every common-root alternative.

There is also an exact CRT recovery of the common root. Suppose the repeated root is \(r\), and in row \(j\) its chord is \(S_j=P(r)-P(s_j)\) or \(P(s_j)-P(r)\). The strip supplies \(q_j\mid A-S_j\), where \(A=a\) for the \(C\)-slot and \(A=b_i\) for a \(D_i\)-slot. Thus
\[
P(r)\equiv A+P(s_j)\pmod{q_j}
\quad\text{or}\quad
P(r)\equiv P(s_j)-A\pmod{q_j},
\tag{7}
\]
with the sign fixed by the actual chord orientation. Choose a fixed number \(h\) of rows with distinct \(q_j\)'s. Since \(q_j\gg n^{1+\mu}\) and \(P(r)\) has polynomial height in \(M\), the product of the \(h\) primes exceeds twice the height of \(P(r)\) once \(h\) is a sufficiently large fixed integer (using \(n\ge M^\sigma\)). CRT therefore recovers the exact integer \(P(r)\), and integer injectivity on the selected tail recovers \(r\). This removes one free root parameter from any later enumeration. It does **not** by itself enumerate the remaining private roots or prove a global upper.

## 4. Four-coordinate chord-jet code: the exact part that transfers

For an actual oriented chord \(V=(x,y)\), define its gap and cubic cofactor by
\[
g(V)=x-y,\qquad
\kappa(V)=\frac{P(x)-P(y)}{x-y}.
\]
For a fixed \(i\in\{1,2\}\), the long path in (4) has two internal chord-vertices \(D_{ij},D_{ik}\). Its four-coordinate code is
\[
\boxed{
\mathfrak J_i(j,k)=
\bigl(g(D_{ij}),\kappa(D_{ij}),
      g(D_{ik}),\kappa(D_{ik})\bigr).
}
\tag{8}
\]
For a cubic \(P(X)=AX^3+BX^2+CX+D\), \(\kappa(x,y)\) is quadratic in \(x+y\) once \(x-y\) is fixed:
\[
\kappa(x,y)
=A\frac{3(x+y)^2+(x-y)^2}{4}+B(x+y)+C.
\]
Thus each \((g,\kappa)\) has at most two ordered physical chord lifts. The two internal chord-vertices in (8) have at most four joint lifts. Their exact scores are then known; the two outer scores are exactly \(D_{ij}+t_i\) and \(D_{ik}+t_i\), each with the usual \(M^{o(1)}\) binary-lift multiplicity. So the full three-edge path has \(M^{o(1)}\) fibre from \(\mathfrak J_i(j,k)\) and its fixed level \(t_i\).

This is the exact decoding part of B03's four-coordinate code, now on a chord-vertex path. It is valid in both trichotomy branches, and the common-root case always has at least one root-private choice of \(i\). The two choices \(\mathfrak J_1,\mathfrak J_2\) are simultaneous and retain both distinct fixed levels; they must not be collapsed into a single path code.

A natural non-cocyclic label on the internal pair is the A05 cofactor determinant
\[
\Omega_i(j,k)=
g(D_{ij})\kappa(D_{ik})-
g(D_{ik})\kappa(D_{ij}).
\tag{9}
\]
The exact scalar levels in (4) are all differences of vertex potentials, hence every scalar cycle sum is a coboundary and supplies no new phase. In contrast, \(\Omega_i\) is the genuine two-chord determinant; A05's mixed finite-difference identity shows it is not a sum of one-root potentials. The next useful arithmetic code is therefore the joint pair
\[
(\Omega_1(j,k),\Omega_2(j,k)),
\]
or the full pair of four-coordinate jets, not another count of the scalar cycle labels.

## 5. Why the existing cycle theorem does not apply verbatim

The A05/B07 cycle packing is on a graph whose vertices are single physical roots and whose edges are records in one fixed \((p,t,T,\eta)\) cell. Here the natural graph has *chord-pair vertices*, and its edge labels range over \(t_1,t_2,\Delta_{jk}\). The moving four-root blocks at either fixed native level are endpoint-disjoint in the common-\\(q\\) branch; in the common-root branch they form a rooted star or an endpoint-disjoint family according to the repeated slot. For a fixed \(\Delta\), the derived cross-row pairs are also a matching. The dense graph obtained by allowing all \(\Delta_{jk}\) has many cycles, but its scalar labels are the exact potential differences \(S_j-S_k\), so its cycle sums vanish identically.

The B03 hypersurface-avoidance conclusion also cannot simply be copied: its extension argument uses the A05 single-root graph and a bounded local cost for each forbidden turn. In the strip graph, fixing one internal chord fixes two coordinates of (8); a supplied hypersurface may restrict the remaining chord-jet points to a curve. The rooted resultant lemma bounds a *supplied nonresonant* curve, but the strip theorem does not yet show that the actual \(D_{ij}\) support avoids every resonant low-degree curve.

The precise remaining target is a two-level code-distribution statement: for any pre-supplied bounded-degree menu on the two jets (8), show that a power-sized subfamily of row pairs avoids the menu, **or** classify the resonant common curves and prove that simultaneous membership for both \(t_1\ne t_2\) forces a power-saving exception. The two distinct levels are the extra input that a one-column argument lacks.

## 6. Exact regression

\`experiments/two_native_strip_theta_checks.py\` checks:
- both exact native levels and the derived \(t_3\);
- the three equal cross-row differences \(\Delta_{jk}\);
- the common-\(q\) case, including \(q\mid\Delta\), \(p_1p_2\nmid\Delta\), and all 18 physical roots in the selected two-row theta being distinct;
- the distinct-\(q\), common-root CRT congruences and exact recovery of \(P(r)\);
- both four-coordinate chord-jet codes and their nonzero cofactor determinants.

The common-root fixture is only a finite CRT identity check; its other endpoint overlaps are not claimed to realize the full asymptotic trichotomy. The unrestricted scalar eighth remains OPEN.
