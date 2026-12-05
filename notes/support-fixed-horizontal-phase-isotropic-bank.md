# The fixed literal horizontal phase on a small prime bank

This isolates a positive transfer for a **preassigned nonzero** horizontal value, with one explicit unresolved gate. It keeps the original true four-root rosters and their positive weights. The auxiliary prime does not have to divide the original level. It does not claim an unconditional supplier, a simultaneous multiplicative phase at the auxiliary prime, or an eighth-moment closure.

## 1. Native rows and the exact receiver

Write \(E=(a,b,c,d)\), \(f(x)=x^3+\kappa x\), \(j=a-b\), \(k=c-d\), \(g=f(a)-f(b)\), \(t=g-f(c)+f(d)\ne0\), and \(P_E=jk\). For a second row \(F\) on the same exact original \(t\), write \(r,s,G,P_F=rs\). All roots and directed chord gaps are genuine. The exact horizontal phase on \(j\ne r,k\ne s\) is
\[
 {\cal H}_{\rm hor}(E,F)=(g-G)\left(\frac r{j-r}+\frac k{k-s}\right)
 =\frac{(g-G)(jk-rs)}{(j-r)(k-s)}. \tag{1}
\]
At the old native \(p\mid t\), this is the additive phase modulo \(p\) on its genuine open chart. An auxiliary \(q\nmid t\) need **not** kill the other terms of the full literal additive phase. The statements modulo \(q\) below are about (1).

For any fixed polynomial-height rational \(h_0\ne0\) and any actual complete source, at most \(L n\) targets have (1) exactly \(h_0\), where \(L=M^{o(1)}\). Indeed, expose one actual target upper head \(x\). Put \(G(r)=f(x)-f(x-r)\), with leading coefficient \(1\) in \(r\). Then
\[
 s=k\frac{h_0(j-r)-j(g-G(r))}{h_0(j-r)-r(g-G(r))}. \tag{2}
\]
Numerator and denominator have respective degrees 3 and 4. A common zero would give \((j-r)(g-G(r))=0\), then \(h_0(j-r)=0\), impossible for a live target. Clear rational constants, reduce the two integer polynomials by their gcd over \(\mathbb Q\), and clear content so that the resulting integer Bézout identity shows that the reduced denominator at every integral solution divides a single nonzero integer of polynomial height. There are \(L\) divisor values and at most four \(r\)'s per value. With \(x,r,s,g-G(r)\) and \(t\) known, the target lower chord is recovered to at most two by its gap and directed score. This also proves a menu of \(J\) exact values costs \(LJn\) per source. A zero value of (1) is no worse: \(g=G\) gives \(L\) choices by two score fibres, or \(rs=jk\) gives \(L\) gap choices, followed by choosing \(x\) and the lower quadratic. Only nonzero \(h_0\) is used below.

## 2. Positive isotropic count, including the diagonal price

Consider one original roster of \(U\) actual rows at exact \(t\), weights \(w_E>0\), total \(W\), with comparable weights on the dyad. A pre-existing old \(p\mid t\) tag may be carried unchanged throughout; it is not a new auxiliary choice. Take \(P=n^\sigma\), \(M\le n^C\), a bank \({\cal Q}\) of primes \(q\asymp P\) of cardinality \(\asymp P/\log P\), and delete the finitely many primes where \(h_0\) is not a unit. Pre-mask single row–prime incidences, losing \(o(P/\log P)\) primes for every row. In particular \(q\nmid jk\) is a row condition and costs \(O_{\sigma,C}(1)\) primes. For each \(q\) and each \(\lambda\in\mathbb F_q^\times\), partition the retained original rows by
\[
 \bigl(g_E-\lambda j_E,\ P_E-(h_0/\lambda)k_E\bigr).
\]
Every two rows in a cell are a true pair from the same roster; Cauchy gives a sum of squared cell weights at least \(W_q^2/q^2\). Summing in \(\lambda\) and \(q\), and using \(\sum_q W_q=(1-o(1))W|{\cal Q}|\), gives raw positive marked mass \(\gg W^2/\log P\). No normalization in \(t\) or in old \(p\) is changed.

The exact four-way ledger for the two cell equalities is:

* If \(\Delta j,\Delta k\ne0\bmod q\), there is precisely one \(\lambda\) if (1) equals \(h_0\bmod q\), and none otherwise. On that locus both \(\Delta g,\Delta P\) are units.
* If \(\Delta k=0\) but \(\Delta j\ne0\bmod q\), there is no match since \(\Delta P=k\Delta j\ne0\).
* If \(\Delta j=0\) but \(\Delta k\ne0\bmod q\), there is precisely one match iff \(\Delta g=0\bmod q\), with \(\lambda=h_0/j\).
* If \(\Delta j=\Delta k=0\bmod q\), there are \(q-1\) matches iff \(\Delta g=0\bmod q\). In particular, a genuine \((j,k,g)\)-residue clone has multiplicity \(q-1\), not one.

Unique-axis defects are power-small. For the third case, the projected exact pair \((j,g)\) has at most \(L\) physical lifts, by the two fixed scores and the gap quadratic. Moreover every fixed bounded-degree exact curve in \((j,g)\) contains at most \(Ln\) roster rows: for each true upper head \(x\), compare the curve with the graph \(g=j^3-3xj^2+(3x^2+\kappa)j\). Verticals and proper intersections have bounded fibres; coincidence with a component fixes \(x\) by the quadratic coefficient and costs at most \(Ln\). Thus the sampled two-coordinate collision bound from [the exact moment-plane basepoint proof, §3](https://github.com/Su-long-ai/math/blob/f286b53de1a3d40d052122aa0c0cb3bf8e00a568/notes/support-moment-plane-basepoint.md) applies in exactly the same single-row pre-mask form. For \(U\ge n^{1+\delta_0}\) it bounds unequal exact projected clones on the bank by a power-small fraction of \(W^2\) (any fixed exponent below \(\min(\delta_0,\sigma)/2\), with the dyad losses there). There is **no** extra \(\lambda\) factor on this branch.

To spell out the aggregate comparison, use original thick dyads with unweighted \(T=\sum U^2\), \(\sum U\ll Ln^4\), \(T>n^{5+\delta}\); equivalently preserve the same common squared comparable-weight scaling for a positive dyad. Exact projected-equal axis defects cost \(LPn^4\); exact full-triple clones with the \(\lambda\) multiplicity cost \(LP^2n^4\). Exact (1) \(=h_0\) on the open charts costs \(LPn^5\) by (2), since every candidate \(q\) has only one \(\lambda\). Take \(\sigma<\delta\) and \(2\sigma<1+\delta\). This leaves one gate:
\[
 \sum_{\substack{\text{original rosters}\\q\in{\cal Q}}}
 \sum_{\substack{E,F\ {\rm retained}\\z_E\ne z_F\ \text{exact}\\z_E=z_F\bmod q}}
      w_Ew_F\ \ll T\,P^{-1-\eta},\qquad z_E=(j_E,k_E,g_E). \tag{3}
\]
Here \(T\) is expressed in the same dyad weight units and \(\eta>0\) fixed. An appropriate small constant in place of \(P^{-\eta}\) after including the logarithm also suffices. Under (3), the **same original** rows carry \(\gg T/\log P\) positive marked mass of open matches (1) \(=h_0\bmod q\), with (1) \(\ne h_0\) exactly. For each resulting genuine pair only \(O_{\sigma,C}(1)\) bank names are possible: \(q\) divides the cleared, nonzero numerator of \({\cal H}_{\rm hor}-h_0\). This does not make a global short list of the names, nor does it make them visible before both records. A pair-specific extra chart hole at an auxiliary \(q\) cannot simply be deleted because it involves only \(O(1)\) primes per pair; that could include every supplied mark. Old native chart deletions or a later true multiplicative phase at \(q\) require their own budget.

In particular, replacing (3) with any proved two-coordinate clone bound would be invalid: a full triple clone has the \(q-1\) penalty. Counting full triple clones with the crude raw residue occupancy \(L(n/P)^2\) per point also does not provide (3) on a slightly superlinear roster.

## 3. A rank-pretrim implication for the missing triple gate

Here is a true structural consequence of failure at the required scale, not a proof of (3). Normalize one real roster to the probability \(\mu(E)=w_E/W\). For each \(E\), rank bank primes by
\[
 m_{E,q}=\mu\{F:z_F\ne z_E \text{ exactly},\ z_F=z_E\bmod q\}.
\]
Every unequal exact triple pair enters only \(O_{\sigma,C}(1)\) primes, so \(\sum_q m_{E,q}=O_{\sigma,C}(1)\). In addition to the previous row masks, remove the top \(R_0=\lfloor P^{1-\tau}\rfloor\) primes at each actual row, for any \(0<\tau<1/3\). This is legal prior to the choice of \(F,\lambda\) and costs \(o(P/\log P)\) genuine prime incidences per row.

Suppose both-mask unequal clone mass in this roster exceeds \(W^2/P^{1+\eta}\), where \(0<\eta<1/3\). Ignoring the partner's mask only enlarges each sum. Since each row sum is bounded, a set of \(\mu\)-mass \(\gg P^{-1-\eta}\) has retained sums \(\gg P^{-1-\eta}\). Draw \(r=\lceil P^2\rceil\) independent real roster anchors from \(\mu\); a hit is an unequal exact triple anchor congruent to the target at that prime. For such a target, if all retained \(m_{E,q}\le P^{-2}\), the expected number of distinct hits is \(\gg P^{1-\eta}\) (use \(1-(1-m)^r\gg rm\) for \(rm\le2\)). Otherwise all \(R_0\) ranked-out primes have hit probability bounded below, and the expected count over the full bank is \(\gg P^{1-\tau}\). The ranked-out primes are used only for this structural inference, **never** as output marks in the Cauchy supplier.

Since the number of hits is at most \(O(P)\), the target has probability \(\gg P^{-\max(\tau,\eta)}\) of seeing more than any fixed multiple of \(P^{2/3}\) distinct hit primes, eventually. Thus one genuine sample encounters such hits on a true set of \(\mu\)-mass \(\gg P^{-1-\eta-\max(\tau,\eta)}\). Choose a nonzero integer polynomial \(B(J,K,G)\) of total degree \(D\asymp P^{2/3}\) vanishing on all exact sample triples. More than \(2r\) monomials and the elementary box pigeonhole give \(\log\|B\|_\infty=O(D\log M)\): evaluate coefficient vectors in a sufficiently large integer box on the \(r\) anchors of polynomial height and compare number of vectors and number of evaluation vectors. For every hit, its actual prime divides \(B(z_E)\); with sufficiently many distinct hits, this contradicts \(\log|B(z_E)|=O(D\log M)\) unless \(B(z_E)=0\). Therefore failure of a correctly rank-trimmed (3) forces a moderate-degree **characteristic-zero** hypersurface containing genuine rows of the indicated mass, all in one original exact-\(t\) roster. Fixed-degree exclusions are not enough, and this elementary interpolation does not guarantee the hypersurface avoids either native score axis.

## 4. A finite-field description at the actual marked prime

This is valid without \(q\mid t\), concerning only (1). For unit \(j,k,r,s\), write \(u=r/j\), \(v=s/k\), and \(\Delta g=g-G\). The literal fixed-horizontal graph on the unrestricted ambient coordinates \(\mathbb F_q^+\times(\mathbb F_q^\times)^2\) is a Cayley graph with displacements \((\Delta g,u,v)\) satisfying
\[
 u,v\ne1,\quad uv\ne1,\qquad \Delta g=h_0(1-u)(1-v)/(1-uv).
\]
Thus multiplicative/additive Fourier diagonalizes the complete graph, with eigenvalues, up to character inversions determined by shift convention,
\[
 \sum_{\substack{x,y\ne\pm1\\x+y\ne0}}
   \chi\!\left(\frac{x-1}{x+1}\right)
   \psi\!\left(\frac{y-1}{y+1}\right)
   e_q\!\left(\frac{2\xi h_0}{x+y}\right).
\]
Indeed \(x=(1+u)/(1-u)\), \(y=(1+v)/(1-v)\). The constant eigenvalue is \((q-2)(q-3)\); for \(\xi=0\) and at least one nonprincipal multiplicative mode the eigenvalue is \(O(q)\), by separating the full product and subtracting the \(y=-x\) restriction. This graph alone does not imply a \(1/q\) density on sparse actual rows, nor a fixed old nonprincipal mode. In particular it is not a substitution of the old full \(p\mid t\) phases by a new \(q\nmid t\) chart.

## 5. Genuine arithmetic regression

For pure cubes use \(E=(195,272,416,344)\), \(F=(106,340,348,331)\) with eight distinct roots, original \(t=-43992485\) and native \(p=30029\mid t\). The native triples are \((-77,72,-12708773)\) and \((-234,17,-38112984)\). On \(q=23\nmid t\), with **prespecified tested value** \(h_0=5\), the literal horizontal phase is \(-39782994426/8635\), exactly different from \(5\), but \(5\bmod23\). Both gaps and both gap differences are units, \(\lambda=12\), and the two genuine cell coordinates on both rows are \((19,15)\). The independent exhaustive finite ledger checks primes \(5,7,11\), all nonzero \(j,k,r,s,h_0\), all \(\Delta g\), and all \(\lambda\ne0\), with 1,159,552 cases. This verifies the identity and exception multiplicities, not the population gate.
