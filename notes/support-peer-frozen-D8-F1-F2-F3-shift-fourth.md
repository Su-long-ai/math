# Paper audit of the public frozen D8 violations: F1, F2 and F3

The December 5 [Layer-norm update in discussion #7418](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7418) reports verified Lean bounds on its frozen F4/F5/F6 and lists the F1 cross repeat and the F2/F3 interfaces as outstanding. Here the stated scalar sixth-moment input for F1 and the stated F2/F3 conditions are already elementary consequences of the fourth moment. This is an independent paper proof with a finite regression, not a claim that the public Lean entries were modified, compiled here, or that any open target was accepted. Namely, all of these are upper bounds on a **discarded complement**, never on the surviving D8 configurations. No outside posting was done.

## Exact setup and one translated-fourth receiver

Let \(A\subset[-M,M]\cap\mathbb Z\), \(N=|A|\), and let \(P\in\mathbb Z[X]\) have degree exactly three. Work with ordered actual tuples and no unmentioned injectivity or reflection assumption. Put \(r_2(s)=\#\{(a,b)\in A^2:P(a)+P(b)=s\}\), and write \(E_4=\sum_s r_2(s)^2\). The equivalent score-difference energy gives \(E_4\ll_{P,\varepsilon}M^\varepsilon N^2\): for \(t=P(x)-P(y)\ne0\), the exact integer gap \(j=x-y\) divides \(t\); once \(j\) is known the remaining equation is quadratic with nonzero leading coefficient \(3a_3j\), where \(a_3\ne0\) is the cubic coefficient. The value \(t=0\) has at most \(3N\) representations because a fixed \(P(x)\) is attained by at most three integers. Thus, for **every** exact \(h\), including reflection-sensitive ones, the number of actual ordered binary pairs on either side of a score shift is bounded by
\[
        \sum_s r_2(s)r_2(s+h)
            \le \left(\sum_s r_2(s)^2\sum_s r_2(s+h)^2\right)^{1/2}
            = E_4.                                             \tag{1}
\]
This does not incorrectly assert a small uniform *single binary sum* fibre at the reflection score.

## F1: both cross and same-shore actual repetitions

Writing \(E_6\) for the count of two ordered three-root multisets with equal cubic score sums, condition on the first actual root on each side. Their exact score difference is an \(h\) in (1). Consequently
\[
                         E_6\le N^2 E_4\ll M^\varepsilon N^4 .
\]
This is the \(E_3^3\) input as defined in the public discussion's F1 cross-side reduction; it is not a stronger sixth-moment estimate. For one specified cross-side repetition \(x_i=y_j\) the count is exactly \(N E_6\). Thus all such repetitions together cost \(O(M^\varepsilon N^5)\), including score collisions and nonmonotone cubics.

For one specified same-shore repetition, choose the shared root (\(N\) choices) and two designated roots on the opposite side (\(N^2\) choices). The remaining two unexposed roots on each side are then compared at a fixed exact score shift \(h\), again paid by (1). The union over the finite slot choices, including the opposite orientation, is \(O(M^\varepsilon N^5)\). This proof avoids an unnecessary assumption of a generic cubic triple-fibre formula for the same-shore repeat.

## F2 and F3: direct fixed-slot bounds for the frozen conditions

The frozen conditions here are exactly the ordinary pair-sum and squared-pair-sum comparisons in the public update's definition table; no change of F5 or F6 semantics is used. For each specified pair of slots on each shore, first choose the four actual roots in those slots subject to the violating equality, not four arbitrary roots with a subsequent free summation. 
* For F2, equality of two ordinary sums has at most \(N^3\) initial four-tuples: three specified roots determine the last exactly.
* For F3, equality of two sums of squares has at most \(2N^3\) initial four-tuples by the same argument (in the frozen positive interval there is at most one last root). In fact the ordinary two-square theorem gives \(M^{o(1)}N^2\) initial four-tuples: the squared-sum fibre at each nonzero \(s\le 2M^2\) has at most \(4\tau(s)\) ordered integral representatives, by Gaussian-integer divisor factorization; \(s=0\) has at most one.

With those four roots fixed, the original full cubic equality is exactly a shift equality for the remaining two roots on each side. Apply (1). This gives \(O(M^\varepsilon N^5)\) for F2 and F3, and even \(O(M^\varepsilon N^4)\) for F3 with the stronger initial fibre. There is only one absolute finite union over the offending positions. Repeated positions internal to a selected pair are already contained in the same-shore F1 payment if such a presentation is allowed. No ordinal or field tag is substituted for any integer sum.

These bounds can be implemented combinatorially via the translation \(s\mapsto s+h\) in Cauchy (e.g. extend by zero off a large finite support). They resolve the stated paper-scale exclusion requirements independent of the public proof-assistant state. Even if all six exclusion bounds are supplied, only the complement of the restricted configuration set has been charged; **no** global \(N^5\) bound for the restricted configurations follows. In particular this is not a way to turn two old signed phases into a scalar lower.

[Finite regression](../experiments/check_support_peer_frozen_D8_exclusions.js) uses exact chosen overlaps of actual fourth, sixth and octuple energies, exhaustive small shifted/nonmonotone cubic samples, and signed and positive root inputs.
