# Genuine transitive \(2\)-axis CRT cycles at critical low-fold size

**Conditional supplier; not an unrestricted moment bound.** Let \(M=n^{2+o(1)}\), \(f\in\mathbb Z[X]\) be a fixed cubic, \(X\subset[-M,M]\cap\mathbb Z\) have size \(n\), and \(S=f(X)\) have \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Write \(L=n^{o(1)}\) for changing factors. We use the [all-grid raw and score bounds](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md), not a random CRT model. Pass to a same-sign tail of size \(\gg n\) on which \(f\) is injective and the fixed-score divisor bound for \(f(x)+f(y)\) has no exceptional central level. Kernels below are still those of the original \(X\).

Fix \(0<\alpha<1/2,\ \beta=1-\alpha\). Take distinct primes \(p,q\) in fixed dyads with \(p^2\asymp n^\alpha,\ q^2\asymp n^\beta\); put \(D=p^2q^2\asymp n\). For every such pair there is a genuine subalphabet \(X_{p,q}\subset X\) of size \(\ge n/L\), with at most one point per CRT residue cell. Moreover:

* There are \(\ge n^3/L\) ordered, genuine equal-score path pairs whose eight roots are all distinct. The two paths form one alternating eight-edge closed walk, and the specified raw \(p^2\)-matching and raw \(q^2\)-matching of the two shores compose to a single 4-cycle. The four \(q^2\)-column labels are all distinct; the two interior \(p^2\)-row labels may coincide.
* For almost all pairs in the prime banks there are also \(\ge n^3/L\) pairs of genuine rectangles with the same **nonzero** alternating integer score, and with eight different actual roots across the two rectangles. This is the other matching topology (two 2-cycles).

These are fixed-bank supplies at exponent three, not a super-fifth lower bound on distinct full octets. They supply no source-only secant-parameter menu.

## 1. Real sparse graphs and exact score kernel

Use raw residues \(p^2\) for rows and \(q^2\) for columns. Let \(A=p^2\), \(B=q^2\). The all-grid bound gives squared ordinary row occupancies \(\ll L n^2/A\) and squared column occupancies \(\ll L n^2/B\). Trim degrees above sufficiently large subpower multiples of \(n/A,n/B\), losing \(o(n)\) roots. The all-grid bound on raw gaps divisible by \(D\) also gives total ordered distinct same-cell pairs \(\ll Ln\). Cauchy therefore allows one actual root in each occupied cell, retaining \(E\ge n/L\) real edges. Matrix entries denote these roots, not their residues.

Let \(Z=4S-4S\). Its full score range is \(O_f(M^3)\). Every translate of a residue class modulo \(D\) contains at most \(Ln\) elements of \(Z\), directly by the translated all-grid estimate with \(K\asymp\max(1,M/D)\). The same applies to path and rectangle score inventories lying in smaller signed folds. No exceptional-prime projection is needed here.

## 2. Two paths with the transitive matching

Consider genuine walks
\[
 r \ \xrightarrow{u}\ s\ \xrightarrow{v}\ r',
\]
each of four edges, with three distinct row positions \(r,s,r'\) and two distinct columns \(u,v\). Give the path the actual alternating score
\[
 d=f(x_{r,u})-f(x_{s,u})+f(x_{s,v})-f(x_{r',v}).
\]
For fixed ordered endpoints \(r,r'\), this is \(f(r)-f(r')\pmod{p^2}\) and \(0\pmod{q^2}\). Thus at most \(Ln\) true scores occur per endpoint pair.

For the \(0/1\) incidence matrix \(C\), the count of unrestricted length-four walks is
\[
 {\bf1}^{\mathsf T}(CC^{\mathsf T})^2{\bf1}\ \ge\ E^4/(A B^2).
\]
This follows by Cauchy on the row endpoint degrees and again on column degrees. A repeated row position costs at most \(O(A^2 B^2)\) even in the complete graph; repeated columns cost \(O(A^3B)\). Both are power-smaller than \(n^{2+\alpha}/L\). The genuine path count is therefore \(\ge n^{2+\alpha}/L\). Cauchy over the at most \(A^2Ln\) bins of endpoints and actual score gives \(\ge n^3/L\) ordered equal-score pairs.

To remove paths sharing a column, fix the actual first path and one of its columns used somewhere in the second. Choose the second middle row (at most \(A\) choices). Its two edges at the shared column are now determined. The other two unknown roots have a prescribed difference of actual scores, with at most \(L\) choices by the ordinary nonzero cubic difference divisor bound. A zero right side forces equal roots by injectivity and hence is impossible between distinct rows. There are at most \(A^3B^2\) first paths altogether, so pairs sharing any column cost \(\ll Ln^{2+2\alpha}\), power-small. The surviving paths use four different columns with two different roots per column; all eight roots are distinct.

Follow one path and reverse the other. The four prescribed row matches and four column matches alternate around this very eight-edge walk. As bijections across its signed shores, their composition is one 4-cycle, even if the two middle row *labels* happen to agree. We have not proved that all four row labels can be made distinct; the straightforward shared-middle-row count costs \(Ln^3\), not a power saving.

## 3. Two genuine rectangles, and the raw carry

The same dense bipartite graph gives \(\ge n^2/L\) actual nondegenerate ordered 4-cycles by twice applying Cauchy to common-neighbour counts and discarding equal rows or columns. Equivalently \(\operatorname{tr}((CC^{\mathsf T})^2)\ge E^4/(A^2B^2)\), and the two repeated-vertex contributions are \(O(AB^2+A^2B)\). Their actual alternating scores all belong to \(Z\cap D\mathbb Z\). The global true zero-score ordered quartet count is \(\ll Ln^2\) by the binary sum divisor bound on the chosen tail. Each proper such quartet can enter the given dyadic prime bank at only \(O(1)\) primes for each axis (a genuine nonzero raw difference must be divisible by the prime). Thus zero-score rectangles are power-small for almost all bank pairs. For each good pair Cauchy over the at most \(Ln\) actual scores yields \(\ge n^3/L\) equal nonzero-score rectangle pairs. For a fixed score and a specified shared root, first choose its neighbour in the smaller degree direction, at most \(L n^{\min(\alpha,\beta)}\) choices, then recover the remaining pair by the nonzero cubic difference divisor bound. This removes all shared-root pairs at cost \(\ll L n^{2+\min(\alpha,\beta)}\), power-small.

The raw alternating sum of a rectangle is \(DJ\) for a genuine integer carry \(J\). Write it as the difference of two nonzero \(q^2\)-raw gaps. For each fixed \(J\), Cauchy bounds the number of such rectangles by
\[
 \sum_h m_{q^2h}\,m_{q^2(h-p^2J)}\ \ll L n^{2-\beta},
\]
where \(m_{q^2h}\) omits the zero gap, with out-of-range indices extended by zero. This is the all-grid squared-gap bound. Thus a list of \(J_0\) fixed carry values, not adapted to each rectangle, retains at most \(LJ_0 n^{2-\beta}\) rectangles; typically \(|J|>n^{\beta-\eta}\) for any fixed \(0<\eta<\beta\).

For \(J=0\) and nonzero true \(d\) there is a stronger pointwise bound \(L\). Write the ordered corners as \(x,x+h,x+k,x+h+k\) with nonzero \(h=p^2u,\ k=q^2v\). If \(a,b\) are the leading cubic and quadratic coefficients,
\[
 d/D=uv[3a(2x+h+k)+2b].
\]
The nonzero \(d/D\) gives only divisor-many signed \(u,v\); then it fixes \(x\) uniquely. For \(J\ne0\) the added quadratic in a genuine anchor prevents this simple divisor-only receiver (this carry identity was also pointed out by the analytic branch). Neither a zero-carry test nor an assumed small menu for arbitrary carries pays the compelled stock.

This checkpoint is an exact mathematical argument. No experimental verification or scalar target closure is claimed.
