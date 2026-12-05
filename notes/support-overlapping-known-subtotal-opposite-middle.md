# Opposite signs on the shared known slot of two aligned subtotals

This is the actual \(3+5\), small-prime continuation of the [aligned overlap](https://github.com/Su-long-ai/math/blob/0556129accefdeb82a6725355eb4ac209488a3fb/notes/support-overlapping-known-subtotal-inactive-middle.md). The tester parts of the two \(2+2\) families remain actual aligned two-score sums, each \(S-X_{\ell,i}\) at the exact real original level \(S\). Their known pairs share one original root, but its two contributions have **opposite signs**. The result keeps the same physical octuples and separately bounded whole-shore weights; no old prime \(p\mid t\), arbitrary nonaligned tester signs, or scalar closure is asserted.

Reflect endpoint raw coordinates and, if necessary, the shared raw coordinate for the first pair. This changes only the corresponding literal signs of the old native modes. With \(u,v,s\) the resulting actual scores of the two endpoints and the common middle, the two added arguments are
\[
                  u+s+S-X_{\ell,i},\qquad v-s+S-X_{m,i}.
\]
The earlier feature/atom proof already allows these signs: two nonzero overlap subtotals and one inside raw slot read the other two inside scores, with at most three raw lifts each. If only the two outside raw slots are retained along with the two subtotals, the exact five-slot level reads the middle score after substitution with coefficient in \(\{-3,-1,1,3\}\), a unit at the measuring primes. The known-source cap is the same \(O(p^{-3+\eta})\) in the hard patterns. Principal holes and the isolated tester forest are paid first on the same genuine stock. Modes with at most three active raw columns and the four-column patterns missing an endpoint or an outside root use exactly the original projection/one-edge proofs. The [middle-active proof](https://github.com/Su-long-ai/math/blob/8c88989e54cbfae840ce8bd12d952e9e10942f8f/notes/support-overlapping-known-subtotal-active-middle.md) already permits the reflected middle argument on the second convolution; its retained centers exclude both \(\pm S\).

It remains to treat exactly the hard mode with both endpoints and both outside roots active but middle native mode principal. It has a stronger, **uncut** bound.

## 1. A genuine nonzero Fourier modulation

As in the aligned proof, \(a(u)\) and \(d(v)\) are the analytic complete pushes of the actual endpoint functions (not a change of original weight). Let \(c,e\) be the two aligned Kummer site products and \(\gamma(s)=|\{y:f(y)=s\}|\), unchanged by the reflection because \(f\) is odd. The literal complete three-block is
\[
              L_\gamma=\sum_{u,v,s}a(u)d(v)\gamma(s)c(u+s+S)e(v-s+S).
\]
Using positive Fourier signs and displacing neither native endpoint phase, the score-model calculation is exactly
\[
 L_1=\frac1p\sum_{\xi\in\mathbf F_p}
    \widehat a(\xi)\widehat d(\xi)\widehat c(-\xi)\widehat e(-\xi)
             e_p(2S\xi).
 \tag{1}
\]
Indeed on inserting the two inversions, \(s\) imposes equality (not negation) of the two input Fourier frequencies. The two genuine \(S\)'s therefore add. This modulation is not an auxiliary test. On the original level distribution the exact \(S=0\) term has \(O(Ln^4)\) mass (one fixed level has \(O(Ln)\) testers and \(O(Ln^3)\) known quintuples, by the binary score completion). For \(S\ne0\) the actual bad \(p\mid 2S\) lie in a polynomial-height finite prime list and are negligibly bank-averaged. It is enough to assume \(2S\ne0\bmod p\).

## 2. No nontrivial rank-one geometric strand

Apply the two-subtotal Fourier representation analysis of the [aligned proof, §1](https://github.com/Su-long-ai/math/blob/0556129accefdeb82a6725355eb4ac209488a3fb/notes/support-overlapping-known-subtotal-inactive-middle.md#1-a-true-signed-site-lemma-and-the-endpoint-representations) **to the four factors before the linear modulation**, using the actual orientation in (1). The same independent primary inputs apply: the [FKM Sidon criterion](https://arxiv.org/pdf/1405.2293) gives the individual \(\mathrm{SL}_R\)'s; [Katz local Fourier](https://web.math.princeton.edu/~nmk/wholebookcorrms.pdf#page=214) reads the signed unshifted linear wild sites and the balanced unipotent transvection at zero. The cross-tester signed-difference gate is unchanged. The only changes in the group accounting are as follows.

* The two subtotal factors now have the **same** negative wild orientation. If their normal simple factors are linked, their full geometric representations must be isomorphic, not dual. For duality the site translate would have to convert a same-oriented collection into a reflected one; this is impossible with three distinct tester indices by the signed-site gate. For equality all sites match with zero displacement, and the balanced transvection at zero leaves no rank-one tame twist there or anywhere else. This is a statement about the full geometric group, after the equivariant inner-normalizer argument, not pairwise match only on a connected component.
* An endpoint carrying one of the subtotal normal simple factors is an exact standard/dual match with geometrically trivial multiplicity line, as in the aligned proof. Reflecting the \(D\) Fourier sign only reflects its old signed-site palette, with no offset. The endpoint rank or wild site test excludes raw-active and nontrivial cubic-cover components, and no endpoint can carry two independent factors.
* A one-dimensional constituent must be trivial on every normal simple subtotal factor. In the independent-factor case this forces each subtotal standard to be paired with a different dual endpoint. In the linked case the same shared factor sees two standards, so it forces **both** endpoints to be duals since \(R>4\). In every permissible pairing both endpoint constituents are thus completely matched with no other factor on them. All possible one-dimensional constituents of the full unmodulated fourfold are geometrically trivial. This argument also rules out an inverse AS rank-one constituent, not just an invariant before twisting.

With \(2S\ne0\bmod p\), the factor \(e_p(2S\xi)\) in (1) kills every possible geometric invariant. All conductor constants depend only on the fixed moment order and finite mode palette (not \(S,p\), the character orders or true roots). At \(\xi=0\) all four separately active factors obey the elementary one-variable \(O(\sqrt p)\) bound. Completing the \(p^{-1/2}\)-normalized fourfold trace therefore gives \(L_1=O_k(p^{3/2})\) with **no diagonal subtraction**. Normalization cannot turn (1) into a translated dummy central family: an artificial dropping of the \(2S\) would restore the missing principal contractions.

## 3. Return to the actual middle raw variable

Set \(U(s)=\sum_u a(u)c(u+s+S)\), \(V(s)=\sum_v d(v)e(v-s+S)\). The only potentially large individual values on a fully good tuple are \(U(-S)\) and \(V(S)\), by the actual shifted-site argument. The centers are distinct, hence at each such value the product is at most \(O_k(p^{3/2})\), without deleting it. Elsewhere both are \(O_k(\sqrt p)\). The finite-critical-score lissity argument for the two endpoint convolutions is unchanged by \(s\mapsto-s\): the possible collisions are
\[
 X_{\ell,i}-S\mp s=\pm X_{m,j}
\]
or a hit on one of the fixed cubic critical values. A different tester is a conditional unary hit. Distinct roles of one tester give a fixed true signed binary score or its polynomial-height norm at a critical value; repeated roles give a unary equation unless \(S\pm s=0\). Those exact critical levels cost \(O(Ln^4)\); their nonexact bad primes are controlled by \(27S^2+4\kappa^3\) (or \(S\) for pure cubes) and the same actual bank averaging. This is precisely the disjoint-simple-section lissity test of the aligned proof, including the local-unit normalization and point at infinity.

On the complement of the two distinct centers, insert \(\gamma-1=f_*1-1\) into the normalized convolutions. At a finite cubic branch, the two convolutions are lisse while this cover factor has inertia a transposition in \(S_3\), or a generator of \(C_3\) for pure cubes. Its normal closure acts without invariants on the standard constituent or either nontrivial cyclic character, while acting trivially on both convolutions. Thus the product trace with \(\gamma-1\) is \(O_k(p^{3/2})\) including the allowed lower-weight errors and finite off-center punctures. At the two centers we already have the required pointwise error bound with \(|\gamma-1|\le2\). This proves the actual uncut \(L_\gamma=O_k(p^{3/2})\).

The two exterior raw factors cost \(p\), and restoration of the genuine old five-root atom costs \(p^{-3+\eta}\), leaving \(p^{-1/2+\eta}\) on good tuples. Other isolated tuples retain the original \(O_k(p^2)\) three-block estimate, supported by their power-small genuine exceptional mass, and the no-isolate forest pays the trivial fallback. This closes the opposite-shared-sign version of the **two aligned overlapping edges** criterion. It does not assume that a triangle or longer path with general native decorations follows, and does not turn the independent small-prime sign estimate into a lower bound on the old same weighted Fourier mode.

The [same real-level regression](https://github.com/Su-long-ai/math/blob/b8a279c2063e67db9c07d378dcde950df269bc88/experiments/check_support_overlapping_subtotal_pairing_trace.js) verifies the shifted Fourier identity in 25 opposite-middle modes, including literal direct raw-lift enumeration in the small-field checks. The test confirms the modulation and weights, not the sheaf independence by simulation.
