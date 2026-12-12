# A cheap score cube modulus leaves only near-Sidon true raw residue classes

**Proved additional exclusion in the low-score-fold branch.** This uses the score modulus, not a separate small-doubling assumption on the raw roots. It goes beyond the raw \(4/3\)-growth PTE receiver, but does not supply the missing obstruction on arbitrary raw inputs.

Let \(f(x)=ax^3+bx^2+cx+e\) be a fixed integral cubic, \(a\ne0\). Suppose \(X\subset[1,M]\), \(M\le n^{C}\), \(|X|=n^{1-o(1)}\), and \(S=f(X)\) obeys \(|jS|\le n^{2+o(1)}\) for every fixed \(j\). Discard the \(O_f(1)\) roots below a fixed positive tail when counting rectangles; nothing changes asymptotically. Put \(Y=S+S\). By the [true fourth moment bound](../checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), \(|Y|=n^{2+o(1)}\), and by assumption its doubling is subpower. The [cheap power modulus theorem](../checkpoints/original-entropy-interpolation-cheap-power-moduli.md) at \(\beta=2/3,h=3\) gives \(d_0=n^{2/3+o(1)}\) with
\[
                   |(4Y-4Y)\cap d_0^3\mathbf Z|\le n^{o(1)}.
\]
Multiply \(d_0\) by a subpower-size prime avoiding every nonzero element of that intersection. Then
\[
 d=n^{2/3+o(1)},\qquad
                     (4Y-4Y)\cap d^3\mathbf Z=\{0\}.                          \tag{1}
\]
The exponent statements are also possible on any prescribed fixed slightly larger scale, with the same argument.

A true raw ordered rectangle is four roots \(x,x+h,x+k,x+h+k\) in the positive tail, with \(h,k\ne0\). Allow repeated opposite corners; only zero steps are discarded. If all four roots are in a common residue class modulo \(d\), then \(d\mid h,k\), and its genuine signed score difference is
\[
 E=f(x+h+k)-f(x+h)-f(x+k)+f(x)
                 =hk\big(3a(2x+h+k)+2b\big)\in d^2\mathbf Z .
\]
It is nonzero in the chosen tail, because \(2x+h+k=x+(x+h+k)\) is large positive. The difference of two such values lies in \(4S-4S\subset 4Y-4Y\), padding the two sides equally if needed. By (1) distinct actual values have distinct residues modulo \(d^3\). But there are only \(d\) residues in \(d^2\mathbf Z/d^3\mathbf Z\).

For any specified nonzero actual \(E\) of polynomial height, the two signed steps \(h,k\) are factors of \(E\), with only \(M^{o(1)}\) possible ordered choices. Then the nonzero coefficient of \(x\) determines the base exactly. Thus
\[
             \boxed{\#\{\text{true nonzero-step raw rectangles in one residue class}\}
                 \text{ summed over every class }\le d\,M^{o(1)}.}
\]
All quantities here are actual integer values, not merely pair moments read at \(d\). This argument does not set the second raw moment to zero. Instead only its proportional residue is used to bound the inventory of exact score differences.

In particular, if a class \(H=\{(x-r)/d:x\in X,\ x\equiv r\bmod d\}\) has \(m=n^{1/3-o(1)}\) roots and \(|2H|\le m^{2-\delta}\) for some fixed \(\delta>0\), then its ordinary additive energy is \(\ge m^4/|2H|\), and at most \(2m^2\) correspond to zero steps. This gives \(m^{2+\delta-o(1)}\) true rectangles, a contradiction. In a regular class, the conclusion forces nearly maximal raw pair sumset even if all higher raw folds are unconstrained.

There remains no contradiction for a raw Sidon class: it has no nonzero-step rectangles at all. In addition, the theorem gives a selected \(d\), not this estimate at arbitrary prescribed \(d\), and small raw pair sumsets have not been shown to occur at that selected modulus. This receiver alone does not prove a fixed-power saving at the sixth scale.

## Finite regression

The [finite fixture](../experiments/astra63_true_score_raw_rectangles.py) passed [GitHub Actions #49003385546 / job #150725164765](https://github.com/Su-long-ai/math/actions/runs/49003385546/job/150725164765) at `bef351b91198c333a18d83a6f9bc27b9d3fbd626`. For the nonpure fixed cubic \(x^3+2x^2+3x+1\), the four-root no-wrap case checked all sumsets through eight folds and eight ordered true rectangles carrying two exact readings and two residue readings. Enlarging the same residue class gave 14 true readings but only eight residue readings; four residue groups collided, including an explicit difference \(12d^3\). This finite collapse is correctly disallowed by the exact model.
