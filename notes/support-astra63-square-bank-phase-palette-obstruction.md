# The primitive square bank forbids low-entropy exact phase palettes

**Proved obstruction, not arbitrary near-sixth exclusion.** A near-perfect one-axis score lift at many large primes cannot have a low-entropy Bohr obstruction for its additive defects and its actual score carry. This uses the new \(2/5\) primitive square-moduli clustering exponent. A shifted quadratic denominator would lose the entire power. Subpower cardinality of a palette alone does not imply the requisite small Bohr covering cost.

## Exact input and result

Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), and \(M=n^{2+o(1)}\). Put \(P\asymp M\), \(F(\theta)=\sum_{x\in X}e(\theta f(x))\). For each chosen prime \(p\in[P,2P]\), let \(v_p:\mathbb F_p\to\mathbb Z\) be any full-domain section with \(v_p(a)\equiv a\bmod p\). Its integer defect and actual carry are
\[
 D_p(a,b)=v_p(a)+v_p(b)-v_p(a+b),\qquad
 C_p(x)=f(x)-v_p(f(x)\bmod p).
\]
They are both multiples of \(p\). It suffices to impose the carry test on any given \(X_p\subset X\) missing \(o(n)\) roots uniformly in the bank; the subset may depend on \(p\). Define the actual phase-label set
\[
 {\cal D}_p=\{D_p(a,b)/p\bmod p:a,b\in\mathbb F_p\}
        \ \cup\ \{C_p(x)/p\bmod p:x\in X_p\}\subset\mathbb F_p .
\]
For fixed \(\tau>0\), let \(B_\tau({\cal D}_p)\) be the smallest number of boxes of coordinate-side at most \(\tau\) on \(\mathbb T^{{\cal D}_p}\) needed to cover the \(p\) points
\[
                         (h d/p)_{d\in{\cal D}_p},\qquad h\in\mathbb F_p.
\]
The points may be counted with multiplicity; this minimum concerns their geometric cover. Then for any fixed \(\varepsilon>0\) one can take a fixed \(\tau=\tau_{f,\varepsilon}>0\) such that
\[
             \boxed{\quad \sum_{p\ {\rm chosen}}
                    B_\tau({\cal D}_p)^{-1}
                           \ll_{f,\varepsilon} P^{9/10+\varepsilon} .\quad} \tag{1}
\]
In particular, a palette of cardinality \(o(\log P)\) can occur for at most \(P^{9/10+o(1)}\) chosen primes. More quantitatively, there is a fixed \(c_f>0\) such that \(|{\cal D}_p|\le c_f\log P\) occurs on a power-small proportion of the prime bank. These restrictions concern the genuine integer lift/carry at the stated prime, not an arbitrary formal modular decoder.

The carry labels need not constrain actual roots in the common injective case: outside at most \(o(n)\) roots on typical \(p\asymp M\), the ordinary residues of the **distinct** physical cubic scores can be made injective, by the divisor count over nonzero true score differences. If a supplied section agrees with those actual scores, \(C_p\) is simply zero there. The theorem does not assert the existence of a section with *both* this agreement and low Bohr covering cost.

## 1. A genuine family of primitive \(p^2\)-angles

In a cover by \(B\) boxes, assign every one of the \(p\) points to one containing box. At least \(p^2/B\) ordered pairs are in a common box. For each difference \(h\) there are exactly \(p\) ordered pairs of its preimages, so at least \(p/B\) differences satisfy
\[
                  \max_{d\in{\cal D}_p}\|h d/p\|_{\mathbb T}\le \tau .         \tag{2}
\]
For such an \(h\), choose its class representative \(0\le h<p\), and form
\(\phi_h(a)=e(h v_p(a)/p^2)\). Its multiplicative defect differs from one by \(O(\tau)\), uniformly in \(a,b\). With the normalized Fourier transform on \(\mathbb F_p\), the real part of
\(\mathbb E_{a,b}\phi_h(a)\phi_h(b)\overline{\phi_h(a+b)}
=\sum_k|\widehat\phi_h(k)|^2\widehat\phi_h(k)\)
is \(1-O(\tau^2)\). Parseval gives a \(k=k(h)\) with \(\Re\widehat\phi_h(k)\ge1-O(\tau^2)\). To upgrade from ordinary correlation to uniform approximation, translate the Fourier sum:
\[
 \widehat\phi_h(k)=\mathbb E_b\phi_h(a+b)e_p(-k(a+b))
      =\phi_h(a)e_p(-ka)\widehat\phi_h(k)+O(\tau).
\]
Since the coefficient has magnitude bounded below, it follows that
\(\phi_h(a)e_p(-ka)=1+O(\tau)\) for **all** \(a\).

The carry part of (2) consequently gives
\[
 \left|e\!\left(\left(\frac{h}{p^2}-\frac{k}{p}\right)f(x)\right)-1\right|
                      \ll\tau\qquad(x\in X_p).
\]
Hence \(\theta_{p,h}=h/p^2-k/p\) is a true angle with \(|F(\theta_{p,h})|\ge(1-C\tau-o(1))n\). For \(h\ne0\) its reduced denominator is exactly \(p^2\). Distinct \(h\bmod p\) give distinct angles even though \(k\) was chosen adaptively, and distinct primes give distinct primitive denominators. The single discarded \(h=0\) at each prime costs at most \(O(P)\) nodes across the bank.

## 2. True spacing from the improved square-moduli theorem

Use [Baier–Corrigan–Lynch, Theorem 5, arXiv:2611.38704v1](https://arxiv.org/html/2611.38704v1#Thmtheorem5), or its stated critical-scale clustering corollary. The number of primitive fractions of denominator \(q^2\), \(q\le2P\), in an interval of length \(\asymp P^{-3}\) is \(O_\delta(P^{2/5+\delta})\). This is precisely the square case, not the nonzero-discriminant quadratic bound in their Theorem 3(ii).

Use the [fixed near-unit estimate for the actual cubic](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md). It supplies a fixed \(u>0\) with
\[
               |\{\theta:|F(\theta)|\ge(1-u)n\}|
                         \ll_{f,\delta} M^\delta n^{-3}.
\]
Choose \(\tau\) sufficiently small in terms of \(u,f\) so the collected nodes have \(|F|\ge(1-u/2)n\), for large \(n\). Since \(|F'|\ll_f nM^3\), an interval of radius \(c_{u,f}/M^3\) at each such node lies in the wider near-unit set. Greedily select a \(c_{u,f}/M^3\)-separated node set. The primitive square cluster bound pays \(O(P^{2/5+\delta})\) nodes per selected node, so the total number of nodes is
\[
   \ll_{f,\delta} P^{2/5+\delta}\, M^3\,M^\delta n^{-3}
                  = P^{19/10+o(1)+O(\delta)} .
\]
Compare to the lower bound \(\sum_p(p/B_\tau({\cal D}_p)-1)\) and take \(\delta\) smaller than the desired exponent allowance. This proves (1). The older \(1/2\) clustering exponent would give \(P^{1+o(1)}\) after dividing by \(p\), and no power-small exceptional proportion. Even the new theorem at non-square shifted quadratic moduli cannot substitute for its primitive square result.

## 3. A useful form beyond palette cardinality

If \({\cal D}_p\) is contained in a centered integer generalized progression modulo \(p\),
\[
 \left\{\sum_{j=1}^{r_p}m_j d_j: |m_j|\le L_j\right\},
\]
pigeonhole the generator coordinates with mesh at most
\(\tau/(r_p\max(1,L_j))\). Its differences satisfy (2), by the triangle inequality; this constructs at least \(p/\prod_j (1+2r_p\max(1,L_j)/\tau)\) good \(h\)'s, without requiring boxes in the ambient palette cardinality. The proof of (1) therefore gives the same bound when \(B_\tau\) is replaced by this product. In particular an exact defect/carry progression of rank/address cost
\[
             r_p\log(2+r_p)+\sum_j\log(1+L_j)=o(\log P)
\]
cannot occur on a positive fraction of these primes, even if its palette cardinality is much greater than \(\log P\).

Critical small-fold arguments can give sections whose exact palettes have \(P^{o(1)}\) values. That fact alone does not give a Bohr cover of subpower cost, and regularization that yields amplitudes merely \(n^{1-o(1)}\) cannot be inserted in the fixed near-unit estimate. No unrestricted bound on the scalar eighth moment is asserted here.

## 4. Real (unreduced) phase entropy is already large at one prime

Let \({\cal D}^{\mathbb Z}_p\) instead be the **true integer** palette \(D_p(a,b)/p,\ C_p(x)/p\), without reducing modulo \(p\). Let \(B^{\rm real}_\tau\) be the number of boxes of the same side length needed to cover \((s d)_{d\in{\cal D}^{\mathbb Z}_p}\) as \(s\) ranges over the real torus. For this stronger cover hypothesis, one prime alone gives
\[
                   B^{\rm real}_\tau\gg_{f,\varepsilon}
                                   \frac{n^3}{pM^\varepsilon}.              \tag{3}
\]
Indeed two independent uniform real parameters lie in the same assigned box with probability at least \(1/B^{\rm real}_\tau\). Their difference is uniform, so the continuous Bohr set \(\{s:\max_{d\in{\cal D}^{\mathbb Z}_p}\|sd\|\le\tau\}\) has that much measure. Take all \(\theta\) with \(p\theta\) in this set, still of the same measure, and apply §1 to \(\phi(a)=e(\theta v_p(a))\). The primitive numerator argument is not needed: every such \(\theta\) has one of its \(p\) shifts \(\theta-k/p\) in the fixed near-unit set. Thus the continuous Bohr measure is at most \(p\) times (1) of the cited near-unit theorem, proving (3). As noted above, the reduced palette modulo \(p\) can have low entropy while the unreduced integer palette does not; (1) concerns precisely that weaker, genuinely square-bank hypothesis.

## 5. Rare carry values cannot alone account for the obstruction

The formulation is robust under fixed small discarded **defect probability**, not just discarded physical roots. Put three probability laws on labels: \(D_p(a,b)/p\) at independently uniform \(a,b\); the same at \(a=f(x)\bmod p\), independently uniform \(x\in X_p,b\in\mathbb F_p\); and \(C_p(x)/p\) at uniform \(x\). One may either use these as integer laws or reduce them modulo \(p\). In the Bohr tests it is enough to control the union of three sets each carrying probability at least \(1-\zeta\) for its respective law, with a sufficiently small fixed \(\zeta\) depending on the desired near-unit window.

In fact the first test gives global mean multiplicative defect \(O(\tau+\zeta)\) and hence a coefficient \(\widehat\phi(k)\) of magnitude \(1-O(\tau+\zeta)\). The translated Fourier-sum comparison is now used in **mean** over the actual \(a=f(x)\bmod p\): its error is bounded by the mean over \((x,b)\) of \(|e(\theta D_p(a,b))-1|\), controlled by the second law. Divide by the same global coefficient. The third law controls the remaining exact carry in mean, so the average of \(e((\theta-k/p)f(x))\) still has real part \(1-O(\tau+\zeta)-o(1)\). This proves the same phase conclusions without a pointwise assertion at every label.

For example, taking a fixed loss threshold \(0<\lambda<1\), a probability law of entropy \(o(\log\log P)\) has all but \(o(1)\) mass on at most \((\log P)^\lambda\) labels: apply Markov to the information content at threshold \(\lambda\log\log P\). If all three laws have this entropy, their union has a sublogarithmic cardinality and the preceding obstructions apply. Thus the integer version forces genuinely distributed complexity in at least one of the three defect/carry laws at every chosen near-critical prime, not just many unused or rare defects.
