# A local limit of higher resultant congruences in the partial transpose

Use the two four-root blocks \(B,B'\) of [the prime-labelled resultant off-diagonal](crt-resultant-offdiagonal-and-hidden-row.md). Both have signs \(+,+,-,-\) and the same exact cubic score \(t\). Their ordered residues coincide modulo \(p\), with four distinct residues. Each is balanced along the two different cross pairings modulo \(q\) and \(r\), so \(S=qr\) divides \(H,Q,t\) for both blocks and \(S^2\) divides their resultants \(\mathscr R\). Here \(H,Q\) denote the signed first and second power sums; write \(\mathscr R\) for the product of the four cross differences.

## 1. Complete first- and higher-order freedom at the large prime

Fix the common ordered residue vector \((r_1,r_2,r_3,r_4)\bmod p\) with \(r_i\) pairwise distinct, \(p>5\). Fix an arbitrary \(t\in\mathbb Z_p\) with its indicated residue. For each of the two blocks separately, **every** pair of \(p\)-adic choices for \(H,Q\) consistent with the common residues is attainable with that common exact \(p\)-adic \(t\). Moreover the eight roots of the two blocks can be made injective modulo \(p^2\).

Indeed, the map \(\Phi(\boldsymbol x)=(H,Q,t)\) with the usual signs has derivatives in position \(j\) proportional to \((1,2r_j,3r_j^2)\). On any three positions the determinant modulo \(p\) is \(6\) times a signed Vandermonde of distinct residues, hence a unit. Fix any lift of the fourth position and apply multivariate Hensel to the three remaining positions. This works for each block and prescribed \((H,Q,t)\) separately, and for arbitrary lift of the fourth position.

For the injectivity claim, first work modulo \(p^2\). The difference vector between the two block lifts, divided by \(p\) and reduced modulo \(p\), is constrained by three linear equations with these same derivative rows. Its solution set is an affine line; the direction spans the kernel of the \(3\times4\) Vandermonde matrix. Every coordinate of the kernel direction is nonzero, by the invertibility of the minors from the other three positions. Thus one avoids at most four choices of the free parameter to put every corresponding root difference at valuation exactly one. Lifting further preserves this property. Noncorresponding roots already have different \(p\) residues.

The resultants themselves are \(p\)-units and satisfy the exact identity
\[
 12\mathscr R=H^4+3Q^2-4tH.
\]
In particular \(S\) is a \(p\)-unit, so the same freedom statement holds for the normalized \(H/S,Q/S\) and resultant \(\mathscr R/S^2\) at \(p\). Subject to the identity and the initial residues, the local \(p\)-data do not impose any further necessary relation in the higher \(p\)-adic digits of the two moment pairs, even with injectivity modulo \(p^2\).

## 2. The small-prime lift is already a Newton identity

For one block \((a,b;c,d)\), define
\[
 f(X)=2X^3-3(a+b)X^2+6abX,\qquad
 f'(X)=6(X-a)(X-b).
\]
For either small prime, each of \(c,d\) is congruent to a different one of \(a,b\), so expansion around the matched root gives equality of the corresponding \(f\)-values modulo the square of that prime. Since the two primes are different this proves
\[
 2t-3(a+b)Q+6abH\equiv0\pmod {S^2}.
 \tag{1}
\]
In fact this lift is **not independent** of the exact moment data. With \(U=a+b\), \(V=ab\), Newton's identities give
\[
 2t-3UQ+6VH=H(3UH-3Q-H^2)
\]
exactly, by inserting the minus-side sum \(U-H\) and product \(V+(Q-2UH+H^2)/2\). Thus the left side of (1) is already divisible by \(HS\) when \(S\mid H,Q\). In particular (1) is not an additional non-tautological resultant constraint. More generally the two monic side quadratics coincide modulo each small prime precisely when \(H,Q\) vanish there, because 2 is invertible. The opposite permutation orientations are properties of the ordered lifts, not extra identities among these unordered moment labels.

For bookkeeping the same tautology can be combined using common \(t\) and the large-prime matching. Write \(U=a+b,V=ab\), and use primes on all corresponding partner quantities. Subtract (1) for the two blocks. Each difference \(U'-U,V'-V,H'-H,Q'-Q\) is divisible by \(p\); hence the subtracted relation holds modulo \(pS^2\). Since \(S\mid H,Q,H',Q'\), division yields the exact necessary identity
\[
 U'\frac{Q'-Q}{pS}+\frac{U'-U}{p}\frac Q S
 -2 V'\frac{H'-H}{pS}-2\frac{V'-V}{p}\frac H S
 \equiv0\pmod S.
 \tag{2}
\]
It is not a prediction of either lifted defect at \(p\) without controlling the unknown plus roots and the other defect.

For comparison, at each small prime \(\ell_0\in\{q,r\}\), choose the matched row residues to be units and different up to sign. For either block the two first quotient differences \(u,v\) satisfy one equation
\[
 t/\ell_0=3r_1^2 u+3r_2^2 v\pmod{\ell_0}.
\]
For any prescribed \(t\in\ell_0\mathbb Z_{\ell_0}\), this has a choice with \(u,v,u+v\ne0\bmod\ell_0\) by excluding at most three values on the affine line. Thereafter one coordinate whose cube derivative is a unit can be Hensel-lifted to realize that exact \(t\), preserving the three inequalities. Thus the same exact choice of the scalar score does not obstruct the independent local \(q,r\) matchings with valuation-one matched lengths and ordinary defects. Finite residue realizations combine by CRT. This is not construction of small actual integer roots with all exact equations, and it does not rule out a cancellation or sparsity argument on the true fixed \(A\).
