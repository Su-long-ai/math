# One genuine modular axis suffices; the other physical columns can jump

This strengthens the [two-axis short digit receiver](support-astra63-deterministic-physical-digit-receiver.md). Fix \(q\ge2\), a real physical alphabet \(A\), and a partition into nonempty disjoint physically supplied columns \(A_u\) indexed by \(u\in I\subset[-U,U]_{\mathbb Z}\); assume all roots in a column satisfy \(x\equiv w+h u\bmod q\), with \(h\) a unit. Multiple index columns may even have equal residues; the selected indexing only has to be fixed per actual raw root. Define
\[
 G_u(\theta)=\sum_{x\in A_u}e(f(x)\theta),\qquad a_u=\|G_u\|_8 .
\]
Then the actual integer moment satisfies the **general weighted inequality**
\[
 T_8(A) \le q^{-1}\sum_{a\bmod q}
       \left|\sum_{u\in I} a_u e_q(a f(w+h u))\right|^8 .             \tag{1}
\]
Indeed expand by the eight physical column indices, using nonnegative actual integer solution counts. Only modularly compatible column words can contribute. For each such word the absolute value of its continuous eight-factor integral is bounded by the product of its eight specified \(a_u\), by Hölder at the true angle. Summing that weighted positive count and using modular orthogonality proves (1). No modular test was substituted for the within-column exact equation, and no second independent wide integer stride was assumed.

Suppose each \(A_u\) lies in an actual arithmetic progression of length at most \(V\); its translate, stride, holes and physical lift height can differ arbitrarily from one column to another. Then
\[
 a_u\ll M^{\epsilon/8} V^{5/8}.                      \tag{2}
\]
For this, the original cubic restricted to the whole physical progression is a cubic in a coordinate interval of length \(V\) with polynomial-height coefficients (a one-element case is trivial). Use the short-top-coefficient lemma of the companion note with an auxiliary integer modulus \(q'\) much larger than every actual score difference in that finite coordinate interval and its short coefficient scale. Its congruence then means exact equality, \(L=O(1)\), and coefficient uniformity proves (2), also for any holes by positivity of actual counts. The same argument holds with unequal \(V_u\) and weight \(V_u^{5/8}\); no claim about improving that weighted modular norm without further data is made.

When the one low modular cubic, after multiplication by a common unit if needed, satisfies the short top coefficient hypothesis at \(q\) with factor \(L\), (1)--(2) give
\[
 T_8(A)\ll M^\epsilon (UV)^5L .
\]
In particular for a fixed depressed cubic \(f\), \(w=0\), and \(q\gg U^3\), one obtains a fifth-scale bound for arbitrary charts \(A_u\subset h u+q(\alpha_u+\beta_u[1,V])\), with any physical \(\alpha_u,\beta_u\) and coprime \(h,q\) (the latter need not be prime). At balanced \(U,V\asymp n^{1/2}\), \(h=1,\ q\asymp U^3\), this covers the critical box of \(N\) ordinary length-\(N\) blocks about \(N^3\) apart, height \(n^2\), and arbitrary starts and strides of the high lifts. The volume condition \(UV\ll M^{o(1)}n\) is needed for a cardinality bound; a sparse subset of a huge \(UV\) box does not inherit the fifth scale just from this lemma.

For arbitrary \(f,w\) and prime \(q\asymp U^3\), (3) of the companion note gives the actual conditional bound
\[
 T_8(A)\ll M^\epsilon (UV)^5(1+D_{4,\mathrm{axis}}/U^2).
\]
Thus, on this *supplied* physical chart an \(n^{5+\delta}\) excess at \(UV\asymp n\) forces a concrete anomalous low-axis fourth moment \(\gg U^2 n^{\delta-o(1)}\). In the complete actual translate family \(w\bmod q\), the fraction of such bad translations is \(O((U^2/q)n^{-\delta+o(1)})\), by the genuine translate fourth-moment average previously proved. This remains a conditional classification rather than a way to manufacture an eligible early modulus for arbitrary raw sets.
