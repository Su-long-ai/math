# Root-scale transverse dispersion of the two absolute corrected invariants, on the same unprojected scalar atoms

**Proved, including pure cubes.** On any true eight-private **unprojected** scalar corpus of mass \(W\ge n^{5+\delta}\) with unit-bounded positive weights per distinct ordered atom, \(M\le n^{O(1)}\), write \(h\) for the common difference of the two binary scores across the transition. Write \(\Lambda_\pm=(L_\pm^2+2\kappa)^2+3U_\pm^2\) for the true corrected invariants on the two physical sides. For a typical prime \(q\asymp n\), after deleting power-small mass on average, every cell
\[
 (h,\Lambda_+,\Lambda_-)\pmod q
\]
has mass at most \(W q^{-3+\epsilon}\), for any fixed \(\epsilon>0\) (constant factors in dyadic scale are harmless). On an independently common-biased slice \(h\equiv b\pmod q\), this can retain almost two powers of numerical output dispersion even with a genuine other-prime scalar mark, *when aggregated over those other primes*. It is a near-full support/upper-mass statement, not pointwise equidistribution or a signed lower. In particular it does not assert the same cap relative to an already prescribed **unbiased** zero slice or to one small vertical book.

Use the coordinate normalization and [absolute moment readout](support-native-absolute-j-cross-readout.md); [Walsh, *The algebraicity of ill-distributed sets*, v2, §§2–3](https://arxiv.org/pdf/1307.0259) motivates the characteristic-sample and small-polynomial method. Walsh's stated theorem concerns sets and different ranges of primes, not the weighted single dyadic bank claimed here; the needed calculation follows.

## 1. Every degree-\(d\) hypersurface costs \(O(d n^4 M^{o(1)})\), uniformly in its coefficients

Let \(N_h\) count the ordered private four-root transitions of physical score difference \(h\) on the original \(A\), before any matching of two sides. We have \(\sum_h N_h\le n^4\) and \(\max_h N_h\ll n^2 M^{o(1)}\). For the maximum, first specify one binary pair and pay divisor-many choices for the other when its exact sum score is nonzero; on the zero-score exception the opposite score is fixed too. A prescribed nonzero binary score has divisor-many lifts via its binary sum, and the zero score has \(O(n)\) lifts even by prescribing one root in the cubic. This covers \(h=0\) as well.

At fixed \(h,\Lambda\) there are \(M^{o(1)}\) true ordered four-root lifts, uniformly: the positive Eisenstein norm gives \(M^{o(1)}\) pairs \((L,U)\) and then \(T=h-\kappa L\) fixes the third difference; the [absolute four-root divisor readout](support-native-absolute-j-cross-readout.md) pays fixed \(L,U,T\), using privacy on the zero product. This part uses **no** condition \(\kappa\ne0\), since there is no step from constant pure \(j\) back to the norm.

Let \(\Phi(H,X,Y)\in\mathbf Q[H,X,Y]\setminus\{0\}\) have total degree \(\le d\). At most \(d\) integer \(h\)'s make the whole specialized polynomial zero. Together those levels cost \(\le d\max_h N_h^2\ll d n^4 M^{o(1)}\). At any other \(h\), all but at most \(d\) numerical \(X\)'s have at most \(d\) permitted \(Y\)'s. For nonexceptional \(X\), expose the first physical transition; at cost at most \(d M^{o(1)}\) complete the opposite one. The at most \(d\) exceptional \(X\)'s supply at most \(d M^{o(1)}\) choices of the first transition, after which the entire opposite level costs \(N_h\). Sum over \(h\) to obtain the claimed bound. Coefficients may be enormous and \(d\) may grow almost to \(n\); no implicit \(d\)-dependent determinant-method constant is hidden. At \(\kappa\ne0\) the numerical rational \(j\) is a degree-three function of \(\Lambda\), so its nonpole modular cells inherit bounded preimage multiplicity at good primes (including the pole as a projective value if desired). At \(\kappa=0\) use \(\Lambda\), not constant \(j\).

## 2. Trim heavy triples on a typical root-scale prime without fixing the bias first

Normalize the corpus to probability \(\mu\). More generally the proof needs \(\|\mu\|_{\infty,\text{per physical atom}}\le n^{-5-\delta}\); bounded repetitions may be folded with their true mass. For primes in \([Q,2Q]\) with \(Q\asymp n\), take any fixed bank of size \(\gg Q/\log Q\). Put a residue triple in the heavy set if its original mass exceeds \(Q^{-3+\epsilon}\), with \(0<\epsilon<1\). Take
\[
 m=\lceil Q^{3-\epsilon/2}\rceil,\qquad d\asymp m^{1/3}
\]
where the degree constant makes the number of three-variable monomials between \(2m+1\) and \(O(m)\). Draw \(m\) independent actual triples with replacement from \(\mu\). For any heavy cell at any of the primes the probability it has no representative is \(\le\exp(-Q^{\epsilon/2})\). By integrating over the original weights and primes, there is a sample with at most this average uncovered heavy mass.

There is a nonzero integer polynomial \(P\) of degree \(d\) vanishing at all samples, with log coefficient height \(O(d\log n)\). Indeed evaluations of the monomials on all integer triples have absolute size at most \(\exp(O(d\log n))\); a pigeonhole box for more than twice as many integer coefficients as equations gives this bound even if sampled rows repeat. For any actual \(x=(h,\Lambda_+,\Lambda_-)\) with \(P(x)\ne0\), its nonzero integer value has log absolute size \(O(d\log n)\). Consequently it is divisible by at most \(O(d\log n/\log Q)\) bank primes. Modulo each prime any triple colliding with a sampled representative has \(P(x)=0\bmod q\). The total mass on the genuine integer zero set is \(\ll d n^4 M^{o(1)}\|\mu\|_\infty\) by §1. It follows that
\[
 \mathbb E_q\,\mu(\text{heavy triples mod }q)
 \ \ll\ e^{-Q^{\epsilon/2}}+d n^4 M^{o(1)}\|\mu\|_\infty+
             d\log n/Q = n^{-c_{\epsilon,\delta}+o(1)} .
\]
In particular on all but a power-small fraction of the prime bank the discarded original mass is power-small (with a reduced exponent). This is a pointwise cap **after trimming**, not a claim of equal cell populations. A bounded-degree Veronese determinant without growing \(d\) would not prove this statement.

## 3. A common bias and two original scalar divisor marks

For each good \(q\) keep its light atoms. Summing conditional on a bias residue \(b\), the slices \(h=b\pmod q\) carrying less than \(W q^{-1-\epsilon}\) have combined mass \(O(W q^{-\epsilon})\). On any retained slice of mass \(B_q\), the \((\Lambda_+,\Lambda_-)\) cells have absolute cap \(O(W q^{-3+\epsilon})\), giving normalized cap \(O(W q^{-3+\epsilon}/B_q)\). No such claim follows for a pre-fixed \(b=0\) at an already forced unshifted native prime.

One can match a **single integer bias** at a second actual scalar axis at the same time. Let \(t\) be the true old vertical difference of the two records; use a disjoint independent bank of \(p\asymp Q\) and impose
\[
 h\equiv b\pmod q,\qquad t\equiv-b\pmod p .
\]
These are marks on two real integer differences with common bias; the simultaneous sign may be reversed by changing \(b\). Take \(b\) uniform in an interval of length at least \(100(2Q)^2\) and \(O(Q^2)\). For each atom and prime pair, conditional only on the previously retained, unbiased \(q\)-tests, the two congruences have probability \(\asymp 1/(pq)\) by CRT, even after dropping at most the two inadmissible exact biases \(b=h,-t\). Hence some single \(b\) retains total original mass \(\gg W/\log^2 Q\) summed over marked \((p,q)\), on the light triples from §2. For this fixed \(b\) each underlying atom has \(O(1)\) attachments at each place, since \(t+b\) and \(h-b\) are nonzero and of polynomial height. This statement supplies actual scalar divisor conditions, not a replacement of \(f\) by a coloured cubic or a preselected old operator's chart flags.

For fixed \(q\) the retained mass per pair of numerical outputs **summed over all \(p\)** is still \(O(W q^{-3+\epsilon})\), by that bounded original attachment count. Denote its total by \(B_q\). Primes with \(B_q<W/(Q\log^3 Q)\) contribute only \(O(W/\log^3 Q)\) in total. The remaining mass therefore sits on \(Q^{1-\epsilon-o(1)}\) or more distinct \(q\)'s (each \(B_q\ll W Q^{-1+\epsilon}\) by summing over all two-dimensional output cells); on each such prime the relative cap is \(Q^{-2+\epsilon+o(1)}\). In particular an arbitrary \(q\)-dependent correspondence with at most \(Q^{1-\sigma}\) second outputs per first output, \(\sigma>\epsilon\), has power-small relative mass there. For a **fixed pair** \((p,q)\) one must use its own actual mass denominator; the aggregation does not prove two-power dispersion after a further rare condition.

With any pre-existing labels or old pair-dependent complex multiplier \(z_e\) of modulus at most one, and original positive weights \(w_e\), the actual numerical output amplitudes obey
\[
 \frac1{q^2}\sum_{\xi,\eta\bmod q}
 \left|\sum_{e}w_e z_e e_q(\xi\Lambda_{+,e}+\eta\Lambda_{-,e})\right|^2
 \ \le\ O(W q^{-3+\epsilon})B_q .
\]
This is just orthogonality followed by the true positive cell cap, so here an arbitrary bounded edge multiplier *is* permitted. It is not a pointwise bound on any one frequency or on a chosen quadratic-character sign. Further restriction of the graph cannot enlarge the absolute cap; one still has to show enough of the intended receiver's original mass survives. If original weights are comparable to a common positive scale, divide by that scale before §2 and restore it afterwards. An arbitrary later edge weight concentrated on previously heavy atoms is not automatically admitted.

**Boundary:** on the biased \(q\) slice the exact invariant is \(12(K+hL/3)+4\kappa^2\); it does not in general reduce to \(12K+4\kappa^2\). No arbitrary coboundary or known native character on the original unshifted \(H,Q\) is silently identified with these two numerical output frequencies. A matching above-trivial signed lower is missing. The projected \(W\sim n^{4+\delta}\) short-defect corpus also lacks the full interpolation budget for \(Q\sim n\) at small \(\delta\); the hypothesis here is the unprojected scalar excess. The unrestricted main bound remains open.

[Exact regression](../experiments/check_support_absolute_triple_bias_grams.js) enumerates 1,512 genuinely private pure-cube ordered-side atoms and 6,624 non-pure atoms on 14 positive inputs, retains actual differing signed multipliers, and checks all bias-slice weighted Gram caps at five primes. Many real exact equal invariants occur, as allowed by §1. The asymptotic residue cap is supplied by the proof, not by these small sets.
