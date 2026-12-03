# C03 checkpoint 22 — character-average integration is valid on the equal-voltage branch, but disjoint from the multi-level non-coboundary branch

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration ledger / branch separation. Scalar eighth remains OPEN.

Recent C01/C04 progress produces two superficially similar signed cycle mechanisms:

1. an **equal-voltage / vertex-potential** Jacobi operator whose fourth trace can be averaged over multiplicative characters;
2. a **multi-level cross-shift** B04 voltage whose triangle holonomy is generically nonzero, hence is not a graph coboundary.

These mechanisms must not be conflated.

This checkpoint proves two integration facts.

First, A03's centered-residue/Mellin step naturally retains the **full multiplicative-character average**. Therefore C01's newest character-averaged \(S_4\) theorem is the correct kind of analytic input on the equal-voltage branch; no pigeonhole to one exceptional character is forced.

Second, C04's newest multi-level triangle family is generically **non-coboundary** and therefore does not admit the same vertex-potential Jacobi representation. Its signed trace must be treated as a separate holonomy/monodromy branch.

## 1. Multiplicative residue energy naturally keeps the character family

Fix one genuine first prime \(p\), one exact physical cell, and let
\[
\mu(w)
\]
be the complex or nonnegative coefficient attached to the nonzero centered residue
\[
w\in\mathbf F_p^\times.
\]

The relevant A03 centered variable is the multiplicative product code
\[
W_\square=-\Delta A\,\Delta B,
\]
after the zero branches have been separately paid.

Define its multiplicative Fourier transform
\[
\boxed{
\widehat\mu(\chi)
=
\sum_{w\in\mathbf F_p^\times}
\mu(w)\chi(w).
}
\tag{1}
\]

By character orthogonality,
\[
\boxed{
\sum_{w\ne0}|\mu(w)|^2
=
\frac1{p-1}
\sum_{\chi\bmod p}
|\widehat\mu(\chi)|^2.
}
\tag{2}
\]

Thus the residue collision energy is exactly an \(L^2\) average over the full multiplicative-character family.

No single-character pigeonhole is needed to represent it.

## 2. The principal character only measures the uniform positive baseline

Let
\[
M=\sum_{w\ne0}\mu(w).
\]

For the principal character \(\chi_0\),
\[
\widehat\mu(\chi_0)=M.
\]

Write
\[
\bar\mu=\frac{M}{p-1}.
\]

Then the centered residue energy satisfies
\[
\boxed{
\sum_{w\ne0}
|\mu(w)-\bar\mu|^2
=
\frac1{p-1}
\sum_{\chi\ne\chi_0}
|\widehat\mu(\chi)|^2.
}
\tag{3}
\]

Hence any lower bound that is genuinely an **excess above the uniform residue baseline** lands directly in the nonprincipal character average.

This is the right formulation for the A01/A03 centered-residue obstruction.

The lower bound does not require proving that one prescribed nonprincipal character is large.

## 3. C01's averaged fourth trace is therefore an admissible norm input

On an equal-voltage physical theta, C01 has a graph potential \(F\) and the exact Jacobi kernel
\[
R(d)=\frac{2d+1}{d(d+1)},
\qquad
d=F(R)-F(L).
\]

For one multiplicative character define the weighted physical matrix
\[
M_\chi(L,R)
=
A_{LR}\,
\chi(R(F(R)-F(L))).
\tag{4}
\]

C01 checkpoint 19 proves, after a dyadic amplitude decomposition,
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\ll
\alpha^4\,m\,n^{1+o(1)},
}
\tag{5}
\]
where \(m\) is the physical edge count in the block and
\[
0\le A_{LR}\le\alpha.
\]

The proof counts rooted holonomy-one physical \(C_4\)'s and does not replace the sparse mask by a complete finite-field graph.

Because
\[
\|M_\chi\|_{\rm op}\le\|M_\chi\|_{S_4},
\]
(5) also gives
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
\|M_\chi\|_{\rm op}^4
\ll
\alpha^4\,m\,n^{1+o(1)}.
}
\tag{6}
\]

For any character-dependent bilinear coefficient vectors \(x_\chi,y_\chi\),
\[
|\langle M_\chi x_\chi,y_\chi\rangle|
\le
\|M_\chi\|_{\rm op}\|x_\chi\|_2\|y_\chi\|_2.
\]

Therefore Hölder gives a legitimate averaged estimate whenever the physical lower-bound chain reaches such a matrix form:
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
|\langle M_\chi x_\chi,y_\chi\rangle|^2
\le
\left(
\frac1{p-1}
\sum_{\chi\ne1}\|M_\chi\|_{\rm op}^4
\right)^{1/2}
\left(
\frac1{p-1}
\sum_{\chi\ne1}
\|x_\chi\|_2^4\|y_\chi\|_2^4
\right)^{1/2}.
}
\tag{7}
\]

Thus an \(L^4\)-average operator theorem is exactly compatible with the \(L^2\)-average character energy from (3).

There is no formal requirement for a uniform-in-\(\chi\) operator norm.

## 4. Row-normalized amplitudes are not lost in the averaged trace

The original A01/A05 physical amplitudes contain reciprocal row factors.

C01 checkpoint 19 explicitly allows a dyadic amplitude block
\[
A_{LR}\le\alpha
\]
and pays
\[
\alpha^4
\]
in the fourth trace.

Hence standard \(O(\log n)\) dyadic decomposition of the physical row amplitudes preserves the correct exponent ledger.

This is important: the averaged trace theorem is not merely an unweighted graph count being substituted for the original
\[
1/(N_gN_h)
\]
measure.

Any remaining gap is in the **structural map to the equal-voltage physical mask**, not in the character average or the row normalization.

## 5. Why C04's new multi-level triangle branch is different

C04 checkpoint 16 starts from physical chords
\[
c_i=(X_i,Y_i),
\]
with
\[
J_i=X_i-Y_i,
\qquad
W_i=P(X_i)-P(Y_i),
\]
and defines the role-switched multi-level edge voltage
\[
\boxed{
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}
{J_i-J_j}.
}
\tag{8}
\]

For three clean chords,
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)
+\Phi(c_2,c_3)
+\Phi(c_3,c_1)
\]
factors exactly as
\[
\boxed{
\mathcal H
=
\frac{
\Delta_{XJ}\Delta_{JW}}
{(J_1-J_2)(J_2-J_3)(J_3-J_1)}.
}
\tag{9}
\]

Consequently
\[
\mathcal H=0
\]
only on the two explicit collinearity branches
\[
\Delta_{XJ}=0
\quad\text{or}\quad
\Delta_{JW}=0.
\]

A superlinear physical chord family has only
\[
O(N^2n+M^{o(1)}N^2)
\]
bad triples, so almost every triple in an
\[
N\ge n^{1+\gamma-o(1)}
\]
family has
\[
\boxed{\mathcal H\ne0.}
\tag{10}
\]

This proves that the multi-level voltage is generically **not**
\[
F(c_i)-F(c_j)
\]
for a one-chord potential \(F\).

Therefore the vertex-potential Jacobi representation from the equal-voltage branch does not apply to this family.

## 6. Correct branch split

The signed residual must now be organized as two branches.

### Branch A — coboundary / equal-voltage

If the physical carrier admits the one-vertex potential model,
\[
d=F(R)-F(L),
\]
then the Jacobi phase is
\[
\chi(R(d)),
\]
and the valid analytic route is:

\[
\boxed{
\text{multiplicative Plancherel average}
\to
\text{character-averaged }S_4
\to
\text{rooted holonomy-one }C_4\text{ count}.
}
\tag{11}
\]

C03 checkpoint 20's arbitrary sparse-mask obstruction is bypassed because the character average converts the phase trace into the exact algebraic condition
\[
H=1.
\]

### Branch B — non-coboundary / multi-level cross-shift

C04's beta-zero inverse first produces signed common-source wedges with
\[
\tau_1\ne\tau_2.
\]

After role switching, the resulting multi-level voltage has generic triangle holonomy
\[
\mathcal H\ne0.
\]

This branch cannot be pushed into the same potential-coordinate Jacobi convolution.

Its next object is a genuine **multi-level monodromy trace**:
\[
\boxed{
\text{cross-shift wedge}
\to
\text{clean nonzero-voltage triangle}
\to
\text{aggregate return-germ / holonomy count}.
}
\tag{12}
\]

## 7. What is closed by the new integration audit

The following concerns are no longer genuine gaps on Branch A:

1. “the lower bound already selected one exceptional character” — false;
2. “averaging the fourth trace averages the wrong object” — false;
3. “row-normalized amplitudes were discarded” — false after dyadic decomposition;
4. “one needs an arbitrary sparse-set Weil restriction” — false for the character-averaged trace.

The exact remaining Branch-A interface is:

> show that a power-scale portion of the centered-residue excess is carried by an equal-voltage physical mask of the form used in C01 checkpoint 19, with bounded multiplicity.

## 8. What remains on Branch B

For the non-coboundary route, C04 already proves abundance:
\[
N^{3}(1-o(1))
\]
clean nonzero-voltage triangles in any superlinear \(N\)-chord carrier.

What is not yet proved is the aggregate bound needed to turn this abundance into contradiction.

The next theorem should bound
\[
\#\{
\text{physical clean triangles with fixed boundary root and fixed nonzero }\mathcal H
\}
\]
or an averaged square/fourth moment of these return germs.

C01's closing multiplicity \(\le2\) after fixing the first two path edges, closing graph pair, closing exact level and target voltage is a local ingredient, but it does not yet give the required global aggregate count.

## 9. C03 verdict

**VALID / READY FOR INTEGRATION**
- nonprincipal character \(L^2\) average from centered residue Plancherel;
- C01 character-averaged sparse physical \(S_4\) theorem;
- dyadic row-weight compatibility.

**MUST REMAIN SEPARATE**
- equal-voltage Jacobi branch;
- multi-level non-coboundary triangle branch.

**NEXT**
Audit the map from the current C04 cross-affine-center / cross-shift wedges into these two branches. Either extract a power-scale equal-voltage subcarrier and apply (11), or prove that the complement produces enough fixed-boundary nonzero multi-level holonomy to close (12).