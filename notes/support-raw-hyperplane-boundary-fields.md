# A true raw hyperplane can have four independent cubic boundary fields

**Unrestricted \(E_8\) remains open.** This concerns the physical-head boundary fields of [the surviving distinct-coefficient raw hyperplane case](https://github.com/Su-long-ai/math/blob/e6db686764c323bc0cc37f4ddfbcc3e590f3aae5/notes/support-native-raw-hyperplane-genus.md), not its native score Stein field. It is a true finite and growing-coefficient geometric-arithmetic obstruction, not a counterexample to the moment estimate.

Work on the signed four-root hyperplane \(\sum h_i z_i=d\), with \(h_i\in\mathbb Q\) pairwise distinct, on \(\sum(z_i^3+\kappa z_i)=C\). On any genuine fixed-head plane-section curve, the boundary is intersection of the Fermat plane cubic \(X^3+Y^3+Z^3=0\) with the line \(A X+B Y+D Z=0\) using the other three coefficients. There is no rational boundary point: Fermat's theorem at exponent three forces one of \(X,Y,Z\) to be zero at any rational point of this cubic, and the other two to be opposite; our line would then force two actual coefficients equal. Thus the boundary consists of three distinct conjugate geometric points, one degree-three closed point, for every physical head. A degree-three divisor without a rational point cannot have any multiple geometric component over \(\mathbb Q\). This applies equally to nonpure \(f\), whose linear term disappears at infinity.

Choose the eliminand among the three nonzero coefficients where needed; at most one coefficient in the full hyperplane can vanish. For \(D\ne0\) the binary cubic is
\[
                 D^3(X^3+Y^3)-(A X+B Y)^3 .
\]
The coefficient formula or a direct resultant gives its discriminant
\[
             -27D^6\,\Delta(A,B,D),\qquad
 \Delta(A,B,D)=A^6+B^6+D^6-2A^3B^3-2A^3D^3-2B^3D^3.
\]
Thus the relevant rational square class is \([-3\Delta]_2\). A rational one-puncture receiver, or a simultaneous fixed quadratic field receiver, cannot be used by merely observing that the geometry lies on a single real hyperplane.

## 1. Four private cubic splitting fields in one genuine sample

Take \(z=(9,-1,-6,5)\) and \(h=(1,2,3,5)\); then the honest row lies at \(d=14\), \(C=637+7\kappa\), all raw endpoints pairwise distinct in absolute value. For \(\kappa=0,2,-3,19\) the exact level is nonzero, outside the finite critical exceptions, and yields the genuine integral hyperplane surface of the cited theorem. The following are the four discriminant square classes, given by the integers \(-3\Delta\) (square factors left in):
\[
\begin{array}{c|r|r}
(A,B,D)&-3\Delta&\text{private odd prime}\\ \hline
(1,2,3)&-876&73\\
(1,2,5)&-40272&839\\
(1,3,5)&-27903&71\\
(2,3,5)&-21708&67
\end{array}
\]
Each boundary field is irreducible cubic with nonsquare discriminant, hence its splitting group is \(S_3\). The four quadratic discriminant fields are independent because the displayed primes have odd valuation only in their own label. Their four splitting fields have full joint Galois group \(S_3^4\). Indeed use induction and the subdirect-product criterion: any common nontrivial quotient of one \(S_3\) with a product of earlier \(S_3\)'s would imply a common quadratic quotient, hence a relation among their independent sign characters. This demonstrates failure of any automatic cyclic, quadratic, or common splitting field simplification on the genuine hyperplane residual.

## 2. The same actual tuple permits growing private boundary ramification

Put \(h_i=T+c_i\) with \(c=(1,2,3,5)\), and keep the same actual row. Then \(d=7T+14\) and \(C\) is unchanged. The four discriminant polynomials \(\Delta\) are pairwise coprime and squarefree sextics (exact univariate resultants/discriminants in the regression). Each has infinitely many prime divisors of its integral values by Schur's elementary argument: after shifting the input assume \(P(0)\ne0\), and if a finite prime set \(S_0\) contained all prime divisors, take \(n=P(0)(\prod_{p\in S_0}p)j\); \(P(n)/P(0)\) is always \(1\) modulo each prime in \(S_0\) yet has unbounded absolute value, contradiction. Delete the finitely many primes dividing their discriminants, pairwise resultants, leading coefficients, or \(6\). Every remaining prime obtained from one polynomial has a simple root modulo that prime and is not a root of any of the other three there.

Choose any finite prescribed number of distinct such primes for each of the four classes. At each prime choose a lift of its simple root modulo its square that makes the valuation exactly one, and combine by CRT into one global integer \(T\). Then each of these marks really ramifies the corresponding boundary quadratic class and is private against all the other three; this is the same set of four genuine physical head directions on the same hyperplane, and their four fields again have full \(S_3^4\) product. We can take \(T\) arbitrarily large, so the four positive normals may even be as close to equal in relative size as desired. None of this constructs a large fixed-\(C\) row family, lets the height budget be ignored, or proves that the relevant class groups actually have large rank. It only rules out deducing a fixed field or a shared small splitting group from the four head directions alone.

Regression: [check_raw_hyperplane_boundary_fields.py](../experiments/check_raw_hyperplane_boundary_fields.py).
