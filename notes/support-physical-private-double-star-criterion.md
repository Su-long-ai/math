# Private rooted six-score stars give an original-set eighth-moment criterion

**Unrestricted \(E_8\) remains open.** This is a sufficient condition on the actual root set, not a universal bound on the criterion. It also states the necessary physical incidence forced by excess. It uses neither a CM calibration nor a finite-field cancellation, and can be applied to the early-named rosters by the same reconstruction.

Let \(A\) be an \(n\)-element integer palette of polynomial height for the fixed depressed cubic \(f(x)=x^3+\kappa x\); write \(g(x,y)=f(x)-f(y)\). Work on the fixed-cubic injective tail, removing finitely many small raw values if necessary. All binary nonzero sums/differences have at most \(L=n^{o(1)}\) representations by the elementary divisor and quadratic read. Use true ordered four-root rows \((x,y;c)\) with \(c=(u,v)\) and exact nonzero \(s=g(x,y)-g(c)\). One may trim signed intra-row coincidences and the zero scores at a total \(Ln^5\) cost in the original positive eighth moment: at fixed \(s\ne0\), each signed repeated root uses an actual binary read in the other two slots, at most \(L\) unless its score is zero for one of boundedly many repeated-root values; these exceptional values give \(O(n)\) rows. At the scalar zero level the usual binary multiplicity gives \(Ln^4\) energy. These trims ensure each retained row has four distinct signed raw values and actual nonzero signed chord scores.

For a fixed **actual** directed chord \(c\) and a fixed actual raw root \(\rho\), let \(C_-(c,\rho)\) count the genuine pairs \((X,d)\), with \(d\) another actual chord, satisfying
\[
         g(d)-g(c)=f(X)-f(\rho)
\]
with all six raw values of \(c,d,X,\rho\) distinct (one may require signed distinctness). Define \(C_+(c,\rho)\) by reversing the two roots of the final difference; all score orientations are literal. For any fixed \(t\ge1\) put
\[
 R_t=\sum_{c}
         \Bigl(\sum_{\rho\in A}C_-(c,\rho)^t\Bigr)
         \Bigl(\sum_{\rho\in A}C_+(c,\rho)^t\Bigr).
\]
The signed-private counts can be computed by enumerating the \(O(n^4)\) true pairs of chords \(c,d\), looking up the exact nonzero difference in a true binary score dictionary, and incrementing the two rooted arrays. The total work is \(Ln^4\) such lookups/reports, without computing the eighth moment. One can lower \(R_t\) further by requiring all *different* raw slots in the two rooted fans to be physically distinct; the only allowed repeated roles are the same common anchor \(c\) and each fan's own shared \(\rho\).

Then
\[
            \boxed{E_8(A)\ \ll_t\ L\bigl(n^5+n^{5-2/t}R_t^{1/(2t)}\bigr).} \tag{1}
\]
In particular, \(R_t\le n^{4+o(1)}\) for even one fixed \(t\) suffices on this **original** palette. On the other hand any fixed excess \(E_8\ge n^{5+\delta}\) forces \(R_t\ge n^{4+2t\delta-o(1)}\) for every fixed \(t\). For \(t=1\) the two inner counts summed over \(\rho\) are the same total private six-root triangle degree at \(c\), denoted \(C(c)\). As each \(C(c)\le Ln^2\), the \(t=1\) necessary condition implies at least \(n^{2\delta-o(1)}\) distinct actual central chords \(c\) for which some true rooted three-variable completion count \(C_-(c,\rho)\) is \(\ge n^{\delta-\epsilon}\) for any fixed \(\epsilon>0\). Indeed chords failing the latter bound contribute at most \(n^{4+2\delta-2\epsilon}\) to \(R_1\). This is an actual rooted incidence requirement; it does not follow merely from an unconditioned lower bound for the sixth moment.

## Proof: reconstruct a raw double star from its rooted triangles

At fixed exact \(s\), let \(m_s\) be the mass of its real rows; for the unweighted original stock \(m_s\) is their count. Unweighted counts may majorize row weights in \([0,1]\). Project to the actual first bipartite chord \((x,y)\) and select one true lower completion \(c\) per edge. There are at least \(m_s/L\) simple edges because the exact other score \(g(x,y)-s\) is known and nonzero. Remove low-degree vertices to keep at least half of those edges and minimum degree \(\gg m_s/(Ln)\). Input rows with \(m_s\le nL^{O(1)}\) contribute at most \(Ln^5\) to the square by the original first moment \(\sum_s m_s\le n^4\).

At each retained central edge \((x_0,y_0;c)\), choose \(t\) ordered neighbors \((x_i,y_0;d_i^-)\) and \(t\) ordered neighbors \((x_0,y_j;d_j^+)\). They can all use distinct raw slots, except for the intended two upper shared anchors: when growing either fan, conflict with a previously used raw value in the varying first endpoint forbids at most one edge, and conflict in a prescribed lower slot forbids at most \(L\) edges by a nonzero binary sum/difference. To verify the latter, fixing the common first endpoint and a lower endpoint leaves a genuine binary equation for the two remaining roots; if its right side is zero, one obtains a forbidden inside-row equality or signed equality. The central row itself is already private. Thus for heavy \(m_s\) the successive choices remove at most \(O_t(L)\) out of each available degree. There are at least \(m_s^{2t+1}/(L n^{2t})\) physical ordered stars (the fixed power of \(L\) is absorbed in the notation).

Each chosen left edge supplies
\[
 g(d_i^-)-g(c)=f(x_i)-f(x_0),
\]
and each right edge supplies \(g(d_j^+)-g(c)=f(y_0)-f(y_j)\). These two arrays of rooted six-root triangles are counted by \(R_t\). Crucially their active labels include the **actual** central lower chord and the two **actual** upper roots \(x_0,y_0\). They reconstruct the whole raw star exactly, as well as \(s=g(x_0,y_0)-g(c)\); the union over \(s\) therefore does not cost a free level label. We obtain \(\sum_{\rm heavy}m_s^{2t+1}\ll L n^{2t}R_t\). Interpolate between this moment and the original first moment \(n^4\):
\[
 \sum_{\rm heavy}m_s^2
 \le \Big(\sum m_s\Big)^{(2t-1)/(2t)}
      \Big(\sum_{\rm heavy} m_s^{2t+1}\Big)^{1/(2t)}
 \ll L n^{5-2/t}R_t^{1/(2t)}.
\]
This proves (1).

The same proof is valid for the upper of an early-named same-level pair stock, when each whole shore has only \(L\) eligible attached modulus names read from an actual nonzero polynomial-height integer. For each \((s,Q)\) take the union of its actual retained rows; it majorizes arbitrary coupled pair masks only in the **upper** direction. The first moment over \((s,Q)\) is at most \(Ln^4\). A decoded real star gives \(Q\) with at most \(L\) choices via the known integer of its central physical row, so the same moment bound and the same price hold. One may also use anchored row-specific counts by restricting the arrays to those actually realized in the heavy row groups under study. This cannot price a divisor name that is only given after reading the other shore.

## Scope of the criterion

A universal proof of the threshold in (1) is a strong arithmetic statement. For example on \(A=[1,n]\) and \(f(x)=x^3\), \(R_1\le n^{4+o(1)}\) universally would imply the critical sixth moment \(n^{3+o(1)}\) by \(\sum_c C(c)\le O(n)\sqrt{R_1}\); the terms with repeated roots are \(Ln^3\) by the binary divisor estimate. The latter six-cubes benchmark is not being used as an unconditional input; see the conditional square-root discussion and original references in [Victor Y. Wang, *Zeta statistics at the square-root barrier for cubes*](https://doi.org/10.56994/JAMR.004.001.004). The point is a checkable physical incidence criterion and an excess-specific hotspot requirement, not a claim that bounding all such rooted triangles is easier than the eighth-moment problem. The attached-name application is likewise a conditional upper, not a source of early names.

[Exact regression](../experiments/check_support_physical_private_double_star.py) gives genuine \(t=2\) double stars on actual positive pure and nonpure cubic roots, with all sixteen different physical slots and exact recovery of a common nonzero level from the two rooted score arrays.
