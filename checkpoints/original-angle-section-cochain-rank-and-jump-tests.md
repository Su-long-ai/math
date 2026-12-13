# True-angle section: short relations, a small-rank cochain, and what it fails to bound

This assumes an actual bright set with all-coset coverage and low growth of every fixed difference fold, as in original-full-section-unmasked-angular-cover.md on a near-six score section. It does not prove that a low-dimensional chart has small volume.

## 1. True integer defect and short-relations lift

Let E be a measurable subset of the circle with E+H_R=T, where H_R is the subgroup of order R, with R≈n². Choose a measurable section b:T→E⊂[0,1) of Rb(t)≡t mod 1; for a finite union of open intervals one may choose the smallest permissible lift. Let

    c(t,s)=R(b(t)+b(s)−b(t+s)) ∈ Z,

preserving this true representative, not reducing it in Z/RZ. If E_0 is a slightly larger low-growth bright set containing E, then c mod R lies in (2E_0−E_0)∩H_R. Choose one section inside E_0. Its |Haar|=1/R and its translates by different kernel labels are disjoint. Each such translate lies in 3E_0−E_0, whose measure is n^(−2+o(1)). Thus there are n^o kernel labels, and the true integer palette c∈[−R,2R] has size n^o as well.

For any positive integer k, take the real vector space on palette labels and quotient by the real span of every integer identity of ℓ¹ length ≤2k holding for the actual labels. The quotient is rational and receives the lattice Λ given by the images of the original unit vectors. Write [s] for a label's vector and ψ for the genuine integer readout from Λ. This uses only true zero relations, not wrap identities mod R.

Sums of ≤k lifted labels have exactly as many different vectors as their actual integer sums. One implication is by ψ; the reverse is the defining short relation. If m is the span dimension, m independent labels furnish binom(k+m,m) different vectors, so binom(k+m,m)≪kR. In particular k≈log² n gives m=O(log n/loglog n)=o(log n). Taking k=n^η with fixed η>0 gives m=O_η(1). These are rank bounds only; imposing more short relations may make the lattice quotient denser.

The elementary cocycle identity has length four and hence is exact upstairs. Put A(t)=E_s[c(t,s)] in the vector quotient, where brackets are applied before integration. It lies in P=conv{[s]:s in the palette}, and integration of the identity gives

    A(t)+A(s)−A(t+s)=[c(t,s)]  in Λ.

Thus A(t) mod Λ is a measurable homomorphism from the circle to V/Λ, hence continuous, of the form t↦t v mod Λ for some v∈Λ. This can alternatively be proved character by character using the standard measurable-character theorem on the circle. Moreover ψ(A(t))=R b(t) by translation invariance in the integrated variable, so ψ(v)=1. The chart is

    A(t)=t v+ℓ(t),   ℓ(t)∈Λ,   A(t)∈P,   b(t)=(t+ψ(ℓ(t)))/R.

This keeps its actual physical winding; v is not assumed short.

## 2. Generic true jump cubes

For an actual integer score sum F and any generic nontrivial superlevel threshold, the boundary is a finite subset of roots of a Laurent equation P_0(z)=V with z=e(θ), where the leading and trailing exponents of P_0 are h and −h, h>0. As V→∞ its algebraic roots have Puiseux exponent +1/h or −1/h. Consequently a product of an even number of boundary branches cannot identically equal a single boundary branch times a fixed root of unity, by parity of these exponents. For any fixed relevant even fold orders, the corresponding exceptional thresholds form finite sets for each branch choice and each fixed root of unity. Choose outside these sets inside the available genuine bright threshold interval.

Ordinary jumps of the smallest-lift section arise at the projected genuine threshold boundaries (ignore the artificial t=0 cut). If a sum of an even number of ordinary jump locations is not zero, it cannot be another ordinary jump by the preceding root-of-unity comparison. For an even list where the total also avoids the artificial cut, independently crossing the input jumps while holding the summed point within one branch of b gives the whole translated Boolean cube of their integer jump heights in the true folded cochain palette. Equivalently one can add one smooth auxiliary input to avoid the cut and adjust it slightly to hold the summed point exactly fixed; this changes the fold order by one and does not add a lift jump. For each individual ordinary physical jump of height h_0/R, the jump vector is one [s+h_0]−[s]: at almost every integration variable the summed point is continuous, and any two such palette differences with the same height agree by a length-four true relation.

## 3. Volume and mass obstacles

The construction does not bound |P∩Λ| and gives no direct small Fourier host. The pure additive counterexample S={0,1,B,B²,…,B^J} with B+1≤2k and B^J≈R has all base carry relations in the quotient; it becomes rank one and has a convex interval with about R lattice points even if its k-fold palette is much smaller. This example alone is not a full cocycle. But sparse full sections can have a similar obstruction: put j(t)=H_i on disjoint arbitrary pulse intervals and j=0 elsewhere, then b(t)=(t+j(t))/R is a real section and its defect is one carry plus at most three signed pulse values. Generic jump locations do not preclude it. Such a model uses few lift bands, regardless of their heights.

In a genuine positive raw shell with |x|~M=n^(2+o(1)), distinct cubic scores have |f(x)−f(y)|≫_f M²|x−y|. If |F|≥n^(1−o(1)) in E, integrating |F|² on an interval of length 1/R gives
    |E∩I|≤n^(−2+o(1)) (n/R + O_f(n log(2M)/M²))
           ≤n^(−3+o(1)).
For any such full bright section each physical lift band has base probability ≤n^(−1+o(1)); hence it must use n^(1−o(1)) bands in measure, not just a sparse pulse palette. This estimate is for one genuine high shell, not a claim that arbitrary cancellations across shells preserve the threshold. A useful next test is to extract an economical convex host from the combination of this high lift entropy, the cocycle range, and exact short-relation properness. Neither rank alone nor general genericity of jumps supplies it.


High lift entropy alone still does not bound the volume of this *particular*
cochain hull. Add a genuine staircase \(\lfloor L t\rfloor\), \(L\asymp n\),
to the pulse function above and leave some nonzero pulse interval of
length comparable to \(1/n^{o(1)}\). Take pulse heights in
\([0,R/2]\) so that the sum remains a lift in \([0,R)\). For every
lift label, its base mass within one specified pulse class is at most
\(1/L\), hence total at most \((1+\#\text{pulses})/L=n^{-1+o(1)}\).
The true cocycle palette lies in a fixed signed sum of pulse heights
and the four staircase carries, so it is still of subpower size and
small fixed-fold growth. Choose all pulse locations inside \((0,1/(100L))\). For each pulse,
one may take s away from them with t+s<1 and {Ls}<1/4, so the
staircase contributes zero and its height actually occurs in the
palette. With pulse heights forming a base-\(B\) chain
and \(B+1\le2k\), the short-relations quotient contains the chain
relations; its real projection in the chain direction has length
comparable to \(R\), despite the high lift entropy. This is a warning
against upper-bounding the entire hull, not an obstruction to a
*dense trimmed* chart: on any fixed pulse interval the staircase is
a single elementary floor chart.
