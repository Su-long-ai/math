# The native two-leaf obstruction survives all finite first-prime digits

**True integer lifts with only a shared congruence, not a shared exact carry.** The [native modular double-leaf obstruction](support-native-modular-double-leaf-shift-obstruction.md) can be selected on a nonsingular locus and lifted, for every \(K\ge1\), to true positive integer records with identical marked carry \(\bmod p^K\) and one identical complete relative phase shift \(\bmod p^K\). Both old boundary roots are fixed as integers and all signed raw/score privacy modulo \(p\) survives. The height can grow to \(p^K\), so this says nothing about upgrading to exact carry when the modulus exceeds the full cubic-score range. It does not refute an original exact-level estimate.

## 1. A nonsingular open of each actual native surface

Use the same pure cubic and native source/boundaries as in the preceding obstruction; take \(p\equiv2\bmod3\) sufficiently large. For one boundary \(a\), the target scalar polynomial is
\[
 T(b,c,d)=a^3-b^3-c^3+d^3 .
\]
Let \(P_1,P_2\) be the two fixed source chords in the CP11 positive-score directions; they agree in native score modulo \(p\). Use the **full literal** functions \(H,Q\), computed as the two original oriented graph voltages added and quotient phases multiplied:
\[
 H=W_{\rm gr}(P_1,(a,b))+W_{\rm gr}((c,d),P_2),\qquad
 Q=\theta(P_1,(a,b))\theta((c,d),P_2).
\]
These rational functions define extensions off the exact scalar surface without identifying the two crossed scores there. On the surface where source and target scalar offsets agree, this is exactly CP47, also over \(\mathbf Q\). In particular, over \(\mathbf Q\) the second quotient reversal factor is \(-G_2/D_2\), not \(-G_1/D_1\) unless the two scores happen to agree.

On \(T=0\) over the native field the unfiltered surface is absolutely irreducible: viewing \(c^3=a^3-b^3+d^3\) over the rational function field, the right side has an irreducible factor with multiplicity one over \(\overline{\mathbf F}_p\) (its affine zero scheme is smooth as \(a\ne0\)), so is not a cube. Cubing gives a primitive Eisenstein polynomial at such a factor. On its live open, the [fixed boundary theorem](support-full-graph-hq-fixed-physical-boundary-fibre.md) makes \((H,Q)\) dominant and generically finite; image dimension is two because each absolute fibre is finite. The generic field degree is at most 150, **including multiplicities**, by the cleared intersection degree bound \(3\cdot5\cdot10\) there: the generic live fibre is zero-dimensional, and possible positive-dimensional denominator components do not increase the isolated degree bound. Thus for \(p>150\) the map is generically separable. The tangent differentials of \(H,Q\) are independent on a dense open of the smooth \(T=0\) surface. Equivalently, the Jacobian of the extended map
\[
 F=(T,H,Q)
\]
in the three unfixed target slots is a unit on that open. After clearing its actual denominators the vanishing determinant is a proper fixed-degree cut on the absolutely irreducible cubic surface, hence has \(O(p)\) field points. For example, Bézout gives bounded degree for the cut curve; a generic linear projection over the sufficiently large field is nonconstant on every component, and its fibre sizes are bounded by that degree.

Deleting this cut still leaves both banks of size \(p^2-O(p)\). The same translated-pair pigeonhole and signed-root greedy selection then give \(\gg p\) paired clean leaves with one shift \(\Phi_1/\Phi_2=(h,q)\), \(h\ne0,\ q\ne1\), **and nonsingular \(F\) at both ends**. The constants here are absolute. As before, the original native target scores of the paired leaves may be required distinct.

## 2. Lift the same labelled pairs, not an independent replacement bank

Take fixed positive integer source representatives of the four source residues. Their true scalar \(t_0\) is divisible by \(p\); if it is zero, adding one \(p\) to one source root makes it nonzero without changing *any* native flag. Fix one positive integer representative for each of the two true boundary slots. Fix an arbitrary shift lift \((\widehat h,\widehat q)\) of \((h,q)\) modulo \(p^K\). For each original paired native leaf, take any lift \((\widehat H_1,\widehat Q_1)\) of its first leaf phase, and prescribe the two target values of \(F\) as
\[
  (t_0,\widehat H_1,\widehat Q_1),\qquad
  (t_0,\widehat H_1-\widehat h,\widehat Q_1/\widehat q)
       \quad\bmod p^K .
\]
Both agree with their own original field data. The invertible \(3\times3\) Jacobian gives a lift of each three-variable target solution, keeping its true boundary fixed. Explicitly, at digit \(j\) write the lift as \(x+p^j z\); expanding the rational functions with unit denominators modulo \(p^{j+1}\) determines the unique \(z\bmod p\) by the native invertible linear system. Iterate through \(j=K-1\).

Choose the unfixed target slots in \([1,p^K]\). Every paired leaf still uses its own original field residue tuple; in particular, the \(\gg p\) pairs are genuine integer tuples and globally signed raw/score private modulo \(p\) except for the prescribed repeated boundary in each bank. The literal rational \(H,Q\) of these lifted targets, not substitute finite-field phase functions, now have the prescribed relative shift modulo \(p^K\). The actual target carry only obeys \(T\equiv t_0\bmod p^K\). Differences of size comparable to \(p^{3K}\) can occur; the construction has not constrained the higher digits needed for exact equality at this height. Thus merely imposing any fixed number of extra first-prime digits at correspondingly enlarged heights cannot provide a universal second shared-spectrum saving. A proof exploiting a modulus greater than the full score range, a uniform bounded-lift-height condition, or an already given exact level is not covered.

[Executable BigInt regression](../experiments/check_support_padic_native_double_leaf_obstruction.js) uses \(p=167\), true source carry \(t_0=-328489\), and the original eleven globally signed-private native pairs. Its Jacobian and Hensel checks preserve both literal phase coordinates and carry congruence for \(K=2,3,4\); at each precision all eleven pairs lift as prescribed and none has both true target carries equal to the true source carry. Scalar eighth remains **OPEN**.
