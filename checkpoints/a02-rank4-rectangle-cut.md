# A02 checkpoint — rank-four rectangle degenerate branch closed

**CLAIM — PROVED.** Import A04's intrinsic rectangle determinant
\[
\mathcal D=(2T-S)(2S-T)-4(P+V).
\]
After fixing three actual pair vertices \(U_0,U_1,V_0\), and writing the
fourth \(V_1=(y,z)\), \(\mathcal D=0\) is exactly
\[
X^2-12(y-z)^2=N
\]
for a fixed polynomial-height integer \(N\).  The uniform quadratic norm
estimate therefore gives only \(M^{o(1)}\) fourth-pair completions.

Hence
\[
\#\{\mathcal D=0\text{ actual rectangles}\}
\ll M^\eta n^6.
\]
Against A04's \(n^{8-o(1)}\) eight-root-distinct rectangle reservoir, the
determinant-zero branch is power-negligible.

Also, after fixing \(U_0,U_1,V_0\) and one value of the mixed resultant
difference \(\Delta_\square R\), there are at most \(2n\) actual fourth-pair
completions.  A subpower list of mixed differences therefore costs
\(n^{7+o(1)}\), still a power below the rectangle reservoir.

**IMPACT.** The A04 rank-four split can discard its quadratic degenerate
surface.  The surviving rectangle problem is genuinely nondegenerate and
broad in mixed resultant difference.

**FILES.**
- \`notes/a02-rank4-rectangle-degenerate-cut.md\`
- \`experiments/a02_rank4_rectangle_checks.py\`

**NEXT.** Use the surviving \(\mathcal D\ne0\) rectangles together with the
exact parallelogram identities in \(t,h,q\) and the first-prime mark.  Do not
return to the label-only graph inverse refuted by A04.


**A02 × A09 CLOSURE.** A09's only uncontrolled alternative was
\(\Delta_\square R=0\).  The fixed-mixed-difference fibre bound above, with
\(k=0\), gives the global zero branch
\[
O(n^7).
\]
After also removing A09's \(O(n^7)\) pair-sum degeneracies, the
\(n^{8-o(1)}\) A04 rectangle reservoir is almost entirely nonzero.  A09's
fixed-nonzero-value estimate
\[
O(n^{32/5+o(1)})
\]
therefore forces
\[
\boxed{\#\{\Delta_\square R\ne0\}\ge n^{8/5-o(1)}}.
\]
So the zero-dot-product obstruction is closed and nonzero mixed resultants
must have polynomial support.
