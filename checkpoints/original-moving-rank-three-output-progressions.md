# Three moving integer output directions: a fifth-power excess cannot live on a long box with two short sides

**The unrestricted main problem remains OPEN.** For a fixed integral cubic and the actual original scalar moment \(\mathcal T=E_8(f(A))\), consider octets which each fit some integer progression
\[
 z_\nu=f(x_\nu)\in u+s[0,K]+t[0,B]+v[0,C],\qquad K\ge B\ge C\ge1.
\]
The three directions and translate are **not supplied**: they can vary arbitrarily with all eight roots. Write \(V=(1+B)(1+C)\), \(D=(1+K)^{1/3}\), \(L=M^{o(1)}\), with the dimensions polynomial in \(M\). Let \(Z\) count this portion. Then
\[
               Z\ll L\{n^5+n^4D V^{10}
                                  +(n^4D)^{5/8}\mathcal T^{3/8}\}. \tag{1}
\]
The first, second and third terms have different meanings. In particular the last is **not** asserted to be an absolute \(Ln^5\) count for an arbitrary much larger full moment. But if \(\mathcal T\ge n^{5+\delta}\), \(V=n^{o(1)}\), \(K\le n^{3+o(1)}\), (1) is power-small relative to the actual excess, even after a sufficiently small old-product loss. The nondegenerate double-basis portion has the unconditional positive count \(L n^4D V^{10}\). All bounds also hold for subweights at most one, with the full unclipped moment on the right. The point is that a freely moving third direction does not require paying \(n\) for a fifth true anchor.

### Moving unary progressions on just five of the eight positions

For any chosen \(r\ge4\) positions with \(r\le8\), the contribution for which those \(r\) true output scores (not the other \(8-r\)) belong to one integer progression of width \(O(K)\) is
\[
              \ll L n^5 + L(n^4D)^{r/8}\mathcal T^{1-r/8}.
                                                               \tag{2}
\]
Discard equal outputs in the actual octet at the global \(Ln^5\) price (fix two roots with equal cubic value and bound the other six by \(n^2E_4\)). For the others, cover an exact one-dimensional fit by the residue/double windows of [Flatseafly, Rev13, §5](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md); the difference of any two of the \(r\) physical outputs has only \(L\) possible step divisors. For windows \(\mathcal B\) with at least \(r\) distinct represented scores, their true raw memberships \(m_{\cal B}\) satisfy \(\sum_{\cal B}m_{\cal B}^2\ll Ln^2\), counting each distinct-score pair in at most two windows per divisor. Each window has scalar norm \(\|F_{\cal B}\|_8\le L D^{1/8}\sqrt{m_{\cal B}}\) by the [checked cubic interval/residue receiver](original-fresh-prime-progression-test-on-true-octets.md). Apply ordinary Hölder with \(r\) window slots and \(8-r\) original unrestricted slots; then \(\sum m_{\cal B}^{r/2}\le n^{r/2-2}\sum m_{\cal B}^2\ll Ln^{r/2}\). This proves (2) without replacing the outside slots by fresh independent rows. We use \(r=5\). The \(r=4\) consequence, for instance, excludes a whole *one-shore* moving length-\(n^3\) progression explanation of a fixed-power full scalar excess.

### Lower-rank and improper cases

If a nonzero kernel relation of the three generators has coordinate bounds \((1000K,1000B,1000C)\), eliminate a short direction with nonzero coefficient. If only the long coefficient is nonzero then \(s=0\) and the claim is immediate from the [two-direction integer theorem](original-moving-rank-two-output-progressions.md). In the other cases, for instance \(a s+b t+c v=0,\ c\ne0\), rewrites the outputs as
\[
       z-u=(sI+tJ)/c,\qquad I=c i-a k,\quad J=c j-bk .
\]
The two index widths are \(O(KV),O(V)\) (swap the two short axes if necessary). No denominator penalty in the dimensions is necessary. The integer lattice \(\{(I,J):sI+tJ=0\bmod |c|\}\) has a basis \((q,0),(b_0,d)\) with \(q,d\ge1,\ 0\le b_0<q\). Thus the second basis coordinate has width \(O(V)\), and the first, \((I-b_0J/d)/q\), has width \(O(KV+V)\); both actual output generators are integers. This gives \(L n^4D V^6\) by the rank-two theorem, including its own collinear/degenerate cases.

For a proper box whose eight index points have affine dimension at most two, project the index points onto the pair of short coordinates. When their image is a line, the points on that line admit an ordinary integer parameter of width \(O(B)\), giving two genuine generators with long width \(K\); a point works as well. Otherwise their affine span projects isomorphically onto the short plane. The output is a rational affine linear function on that plane, whose two slopes arise from any true affinely independent short triangle. Subtract an actual base point; the same integer-lattice argument converts this exact integer-valued fit to a true two-direction progression with widths \(O(B+C),O(C)\). No curve or profile name is charged by these reductions.

### Packing the true index points and covering the long translations

On a strongly proper original box, the scalar four-versus-four equality implies full vector balance in the integer indices. When the eight points span affine three-space, apply [Edmonds, *Minimum partition of a matroid into independent subsets*, Theorem 1](https://upload.wikimedia.org/wikipedia/commons/2/2d/Minimum_partition_of_a_matroid_into_independent_subsets_%28IA_jresv69Bn1-2p67%29.pdf) to the eight **labeled** vectors \((1,i,j,k)\) over \(\mathbb Q\). Failure to partition them into two independent quartets forces a rank \(h\le3\) subset of size \(>2h\). Rank one means at least three equal index points, already paid by repeated outputs; rank two puts five on one affine line, whose primitive index parameter has span \(O(K)\), paid by (2); rank three puts seven in one affine plane. The eighth must lie there too by the actual vector balance, contrary to affine dimension three. Thus we need only count the cases with two complementary true affine bases. This use of the partition theorem is for eight real integer index positions, not a claim about a generic polynomial configuration.

Assume \(s>0\) by reversal. Keep \(t,v\bmod s\), rounding their quotients down in steps \(\Delta_1=\lceil K/B\rceil,\Delta_2=\lceil K/C\rceil\) respectively, to give \(t',v'\) and an integral shear of the long coordinate. At each \((s,t',v')\) take a fixed maximal disjoint translate packing of
\[
         \Pi=s[-K,K]+t'[-B,B]+v'[-C,C].
\]
As in the two-direction proof, the original translate of \(\Pi\) meets a selected one, so the sheared original octet lies in a selected enlarged container with index bounds \((6K,3B,3C)\). Strong properness ensures injection and \(|\Pi|\asymp KBC\): undo the shear on any index difference in the enlarged box, or on its signed eight-term sum, at cost less than the earlier \(1000\) margin. For each fixed \((s,t',v')\), a true output belongs to only \(O(1)\) such enlarged containers, by the disjoint translates lying in its constant dilation. Affine independence of physical quartets is preserved by the shear and common index translation. Relevant parameters have polynomial height by solving three raw differences at a true independent quartet via integer minors.

**Bounded multiplicity for one actual independent quartet.** Guess the three pairs of short-coordinate differences from the first point; there are \(O(V^3)\) choices. The determinant of the three columns of differences \((z,j,k)\) is \(s\) times a nonzero index minor, so the actual \(s\) has only \(L\) choices. Two linearly independent short difference rows exist; their \(2\)-by-\(2\) determinant \(d\) satisfies \(1\le |d|\ll V\). The two congruences for \((t',v')\bmod s\) have at most \(|d|\) solutions, by the integer Smith form of this matrix. On fixing them, Cramer's rule in the two *real* difference constraints gives interval lengths \(O(sKC/|d|)\) and \(O(sKB/|d|)\) for \(t',v'\). Their respective roundings then give at most \(O((1+V/|d|)^2)\) possibilities. Even the crude product gives \(LV^6\) eligible enlarged containers per actual independent quartet, with no long-side \(K\) loss. The two-congruence product actually saves one of these powers if desired. The estimate here uses no supplied step names.

### Pay the signed equality by two true four-root anchors

Fix an enlarged container, the eight **short index pairs**, and one of the boundedly many divisions into two complementary affine bases. At a short label \(\ell=(j,k)\) the raw roots have scores in one residue modulo \(s\), across an interval of length \(O(sK)\). Let \(m_\ell\) be that actual root count. For a particular ordered four slots \(S\), let \(N_S\) count its affinely independent raw quartets on the specified labels. If there exists even one such quartet, then
\[
                        N_S\gg\prod_{i\in S}m_{\ell_i}. \tag{3}
\]
Indeed the affine determinant is linear in the four long coordinates with coefficients depending only on the short labels. At least one coefficient is nonzero. If any active slot has at least six raw roots, after freezing the other slots its bad determinant can prescribe only one score, hence at most three roots; at least half remain. If all active slots have at most five possible roots, freeze those as in a single genuine independent witness and leave all inactive slots free; this loses at most a fixed factor. Products here include repeated choices as usual; if the determinant is nonzero the four index points are automatically different. This step is why incompatible approximate bases or coplanar concentrations are not accidentally charged.

The actual positive count for these labels, ignoring both determinant restrictions only for the analytic upper, is at most \(L D\prod_{i=1}^8 \sqrt{m_{\ell_i}}\) by Hölder and the cubic residue/window norm at each true label. If both bases have a witness, (3) and AM–GM bound this by \(O(LD(N_S+N_{S^c}))\). If either has no witness there is no requested record. Each physical independent quartet is now charged over at most \(LV^6\) containers, \(O(V^4)\) unused choices of the other four short labels per container, and a bounded number of slot divisions. Its own four short labels are read, not independently guessed again. There are at most \(n^4\) physical quartets. This proves the claimed absolute \(Ln^4D V^{10}\) payment on the double-basis portion, and (1) follows. In particular no independence between the two real shores, or enumeration of all affine rational output generators, was used.

[Actual cubic regression](../experiments/check_true_rank_three_double_basis.js): 23 translated disjoint scalar collisions with all three actual coordinate balances, 1,610 independent raw quartet/divisor certificates, and 805 complementary-basis partitions. No inverse claim that every counterexample admits such a moving progression; modular progressions at the assigned prime and positive off-diagonal oscillation are separate questions.
