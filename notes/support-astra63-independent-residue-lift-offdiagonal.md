# Independent physical residue lifts do not produce a fifth-scale excess

**Deterministic comparison of random experiments, not a claim about an arbitrary chosen lift.** Let \(f\) be any fixed integral cubic, \(M=n^{a+o(1)}\), \(1\le a\le2\). Independently for each raw residue \(r\bmod n\), choose one actual integer \(X_r\in[1,M]\) in that class, with arbitrary per-value probabilities bounded by \(O(n/M)\); the allowed patterns may depend on the residue, any parameters and the polynomial before sampling. Writing \(A=\{X_r\}\), the exact permutation-diagonal contribution is
\[
 \mathcal D(n)=24n^4-72n^3+82n^2-33n .
\]
The expectation of the whole **nonpermutation** contribution satisfies
\[
        \mathbb E\big[T_8(A)-\mathcal D(n)\big]
                 \ll_{f,\epsilon} n^{8-3a+\epsilon}.
\]
In particular at critical physical height \(M\asymp n^2\), the expected nonpermutation contribution is only \(n^{2+o(1)}\), not just \(O(n^4)\); with probability \(1-O(n^{-\eta/2})\) it is at most \(n^{2+\eta}\) for each fixed \(\eta>0\), taking a sufficiently small \(\epsilon\). The upper applies even if the lift law is conditioned independently in each residue to force a deep genuine physical phase. This is not the earlier generic linear-generator model: the \(n\) lift distributions are independent, residue-specific and already constrained to a common actual nontrivial angular window if desired.

### Proof by exact cancellation patterns

Expand the original equality in eight signed slots. In a fixed occurrence pattern let \(k\) be the number of distinct raw roots and \(\ell\) the number with nonzero net signed coefficient. There are only finitely many patterns and each active coefficient is an integer from \([-4,4]\setminus\{0\}\). Inactive raw roots have at least two occurrences, hence
\[
 k\le4+\ell/2.
\]
The net coefficients sum to zero, so \(\ell=1\) is impossible. At \(\ell=0\) the positive and negative multisets are identical, giving precisely the displayed \(\mathcal D(n)\), e.g. by summing the five multiplicity partitions of four. Any fixed raw tuple with \(k\) distinct roots has selection probability at most \(O((n/M)^k)\); two distinct physical roots in the same residue have instead probability zero. It is legitimate to omit this latter restriction for an upper.

If \(\ell=2\), the active coefficients are opposite, so two distinct roots have the same true cubic score. Since a fixed cubic is strictly monotone far enough on the positive axis and eventually leaves every fixed bounded score range, the number of such pairs in \([1,M]\) is \(O_f(1)\). Choose the \(k-2\) inactive letters arbitrarily. After multiplication by the selection probability this is \(O_f(n^k M^{-2})\), at most \(n^{5-2a+o(1)}\). For a pure cube there are no such pairs at all.

For \(\ell\ge3\), at most \(M^{k-\ell}T_\ell([1,M];f)\) choices occur. To see this, fix the inactive roots, drop distinctness of active ones for the upper, and integrate the product of the \(\ell\) exponential sums for their actual nonzero integer coefficients. Hölder and integer torus dilation bound it by the ordinary absolute \(\ell\)-th moment of the same cubic. For full intervals,
\[
 T_4\ll M^{2+\epsilon},\qquad T_8\ll M^{5+\epsilon};
\]
the uniform elementary interval argument is also recorded in [the actual raw-address theorem, full-interval subsection](https://github.com/Su-long-ai/math/blob/dbb163aa3df9988e25f909a8ed183fc30c0beb4f/checkpoints/original-generic-raw-addresses-uniform-cubic-eighth-at-diagonal-scale.md#a-full-interval-input-with-uniform-coefficient-dependence). For \(\ell=3\), the fourth moment alone gives exponent \(\mathbb E\ll n^{5-3a/2+o(1)}\). For \(4\le\ell\le8\), interpolate fourth/eighth to obtain \(T_\ell\ll M^{3\ell/4-1+\epsilon}\). Multiplying the exact physical configuration count by \((n/M)^k\) now gives exponent at most
\[
       4-a+\ell(2-a)/4+o(1).
\]
For \(1\le a\le2\) its largest value, at \(\ell=8\), is \(8-3a+o(1)\); the two smaller cases do not exceed it either. Markov yields the claimed quantitative finite-power tail. No assumption is made about independence of events attached to different tuples; only the independently sampled *physical residues* justify the one fixed tuple's product probability.

### A coherent example and what is actually excluded

At inert primes \(p=n\equiv2\bmod3\), with \(f(x)=x^3\), choose in each residue uniformly from the actual integers \(x=r+pt,\ p/2\le t\le p\), with \(\|x^3/p^3\|<\tau\) for any fixed small \(\tau>0\). These choices exist with \(\gg_\tau p\) options per residue by the [actual coherent Gauss-completion argument](../notes/support-astra63-balanced-dyad-secants-and-rational-fans.md#9-fully-coherent-raw-host-same-pn-same-depth-three-center-natural-positive-full-proper-ledger). No switch of phase or residue is made between the different letters. Then \(M\asymp p^2\), \(H(1/p^3)\ge(1-O(\tau^2))T_8\) deterministically by the coefficient-positive norm inequality, while typically the exact moment is at the diagonal scale and there are \(p^{2+o(1)}\) off-diagonal records at most. The independently sampled high lifts are primitive with probability tending to one, because for any fixed small prime \(\ell\ne p\) each residue has a positive proportion of coherent lifts not divisible by \(\ell\) by the same quadratic completion on the unrestricted progression in \(t\), and for larger primes the per-residue divisibility probability is \(O_\tau(1/\ell+1/p)\), giving an exponentially small union bound over primes \(\le p^2+p\). Thus the actual deep near-unit signal and unusually coherent root phases are insufficient to generate excess without deterministic correlations among lift choices. This excludes an entire independent construction family, not arbitrary correlated residue selections, and does not replace the distinct structured fifth-scale examples.


### A short genuinely correlated seed still obeys a fifth-scale target

In the critical regime \(M\asymp n^2\), the same atomic argument only needs the joint probability bound for a tuple's own at most eight raw residues. If the lift distribution is \(d\)-wise independent, with each actual per-residue atom \(O(1/n)\), then a specified tuple of \(k>d\) distinct residues has probability at most \(O(n^{-d})\) by forgetting all but \(d\) choices. Every pattern in the preceding proof therefore loses at most a factor \(n^{(k-d)_+}\). Consequently
\[
  \mathbb E[T_8-\mathcal D(n)]\ll_{f,\epsilon}n^{\max(2,\,10-d)+\epsilon}.
\]
Five-wise independence already gives the required fifth upper in expectation; six-wise gives diagonal order; seven-wise only third-scale off-diagonal; eight-wise the previous second-scale off-diagonal. No result is inferred for an arbitrary selected seed.

For a concrete coherent realization let \(p=n\) be an inert prime and give every raw residue a fixed list of **exactly \(p\)** physical coherent lifts in \([1,C_\tau p^2]\). The lists exist by taking a fixed number of intervals of length \(p\) in the lift index, each contributing \(\gg_\tau p\) by the same actual quadratic completion. A uniformly random degree at most \(d-1\) polynomial \(Q\) over \(\mathbb F_p\) selects the \(Q(r)\)-th option of list \(r\). The evaluations in any \(d\) distinct raw residues are independently uniform by the Vandermonde determinant, even though the entire host is determined by \(d\) field elements rather than \(p\) independent draws. Thus this small-seed correlated family can keep all root phases near \(1/p^3\) while excluding fifth excess above the stated expectation scales. The explicit construction supplies a genuine residue-coded family, not a random phase argument and not an assertion about worst-case coefficients.

[Finite independent-lift GitHub Actions](https://github.com/Su-long-ai/math/actions/runs/48980318606/job/150651397770) check the exact diagonal permutation formula and the exact whole convolution, for the same sampled actual root set with pure and nonpure cubic scores. At \(p=41,59\) the pure-cubic nonpermutation counts were 3456 and 8064, respectively. The regressions do not establish the asymptotic exponent or the short-seed tail.
