# Across-prime obstruction to low-degree physical prefix cuts

Status: **proved marked-incidence receiver**, not the unrestricted cubic eighth-moment theorem. The estimate permits a different, fully adaptive polynomial in every native cell. It does not itself supply a low-degree polynomial from an insufficiently mixing *other* prime; that is a separate inverse-sieve step.

Write \(\mathcal L=M^{o(1)}\) for divisor/polylog factors. More precisely, every use of this notation can be replaced by \(O_{f,\epsilon}(M^\epsilon)\) with arbitrarily small fixed \(\epsilon>0\). In the polynomial-height regime \(M\le n^{C_0}\) these factors are \(n^{o(1)}\). Implicit constants in this note are uniform in the degree parameter \(D\) as displayed. The regime used below is \(p\asymp n\); no low-fold, raw Sidon, pure-cubic or interval assumption.

## 1. A physical array cut simultaneously by many primes

Let \(A\subset [-M,M]\cap\mathbb Z\), \(|A|=n\), let \(f=aX^3+bX^2+cX+e\), \(a\ne0\), and let \(s(x,y)=f(x)+f(y)\). For now take an arbitrary physical point set \(Y\subset A^2\) on which the **integer** reading \(s\) is injective. The set is fixed before the primes. Put \(B=|Y|\), let \(\mathcal P\) contain all primes in \([n,2n]\) except the finitely many dividing \(3a\), and put \(N=|\mathcal P|\asymp n/\log n\). Restricting the family by \(o(N)\) primes changes nothing.

For *each* \((p,t)\) with \(p\in\mathcal P,\ t\in\mathbb F_p\), one may choose an arbitrary nonzero real or complex polynomial \(G_{p,t}(X,Y)\) of degree at most \(D\). These choices can depend on all the true points, the original exact score, \(p,t\), and external computations. The marked count is
\[
 I(Y)=\#\{(P,p): P\in Y,\ G_{p,s(P)\bmod p}(P)=0\}.
\]
For every \(K\ge1\), uniformly in those choices,
\[
 \boxed{\quad
 I(Y)\ll_f\mathcal L\left[
 NB(K^{-1}+n^{-1})+Nn(D^3+D^2K^2)
 +D^7 B^{2/3}(Nn)^{2/3}+D^5B+D^9Nn
 \right].
 \quad} \tag{1}
\]
In particular if \(B\ge n^{1+\gamma}\), \(D\le n^{\gamma/40}\) and \(K=n^{\gamma/16}\), the marked fraction is at most \(n^{-\gamma/20+o(1)}\). Indeed the five polynomial factors after normalization \(NB\) are bounded respectively by exponents \(-\gamma/16\), \(2\gamma/40+2\gamma/16-\gamma\) (or \(3\gamma/40-\gamma\)), \(7\gamma/40-\gamma/3\), \(5\gamma/40-1\), \(9\gamma/40-\gamma\). One may assume \(0<\gamma\le1\) since \(Y\subset A^2\).

First discard \((x,y),p\) if either coordinate belongs to a raw \(p\)-class with more than \(K\) elements of \(A\). For each fixed \(x\),
\[
 \sum_{p\in\mathcal P} \#\{x'\in A:x'\equiv x\bmod p\}
 \le N+\sum_{x'\ne x}\#\{p:p\mid x-x'\}\le \mathcal L N.
\]
The same holds for the second coordinate, hence the cost \(\mathcal L NB/K\) on the actual \(Y\), not just uniform points on the full grid. Remaining marked points above a fixed residue point of \(\mathbb F_p^2\) have multiplicity at most \(K^2\).

Next discard singular modular levels. There is a nonzero fixed \(\Delta_f(U)\in\mathbb Z[U]\) of degree at most four, obtained by taking resultants against \(f'(X)\) and \(f'(Y)\) in \(f(X)+f(Y)-U\). For \(p\nmid3a\), the projective closure of \(E_t:f(X)+f(Y)=t\) is smooth at infinity: the leading form \(a(X^3+Y^3)\) has at infinity no simultaneous vanishing of its two partial derivatives. An affine singularity forces \(\Delta_f(t)=0\bmod p\). (Finitely many primes clearing any fixed scalar convention for the resultant may also be excluded.) The actual \(s\) with \(\Delta_f(s)=0\) contribute \(O_f(N)\) since it is injective; each other \(s\) supplies only \(\mathcal L\) exceptional primes by the divisor bound. Count this within \(\mathcal L(NB/n+Nn)\). Every retained \(E_t\) is geometrically integral by projective Bézout: any distinct components of a plane cubic would meet, and any repeated component is singular.

On each marked cell factor \(G_{p,t}\) over \(\mathbb C\), ignoring multiplicities, and assign each retained marked point to exactly one of its vanishing factors. This assignment is vital; it gives at most one marked incidence per \((P,p)\). There are at most \(D\) factors. Remove a factor's assigned group if it has at most \(D^2+3D K^2\) points; summing gives \(O(Nn(D^3+D^2K^2))\). Consider a surviving group and its absolutely irreducible factor \(F\), actual degree \(d\le D\). More than \(d^2\) true points are on \(F\). The rational matrix of monomial evaluations of total degree at most \(d\) then has kernel dimension one: by Bézout every vanishing polynomial of degree \(\le d\) must be a scalar times \(F\). In particular \(F\) can be chosen primitive integral by maximal minors, and
\[
 \log(2+\|F\|_\infty)\ll d^3\log(2M).
 \tag{2}
\]
This also handles absolute factors of a real polynomial that are not a priori real: a factor that really carries the required rational points has real, indeed rational, coefficients after scaling. Its primitive reduction cannot be identically zero at any prime. The marked group supplies more than \(3d\) distinct residue points of \(F\bmod p\) on \(E_t\). Over \(\overline{\mathbb F_p}\), Bézout now forces \(E_t\mid F\bmod p\).

## 2. The same genuine curve cannot repeat across many marked cells

Here is an elementary effective proof that avoids relying on reduction of absolute irreducibility. For a fixed physical \(F\) meeting (2), divide by the monic polynomial \((f(X)+f(Y)-U)/a\) in \(Y\). In
\[
 R(X,Y,U)=a^d\operatorname{rem}_Y(F,(f(X)+f(Y)-U)/a),
\]
all coefficients are integers; reducing \(Y^j\) takes at most \(j\le d\) substitutions of \(Y^3\). Weighted total degree, with \(X,Y\) weight 1 and \(U\) weight 3, is at most \(d\). Every coefficient of \(X^iY^j\), \(j<3\), is thus a polynomial \(R_{ij}(U)\) of degree at most \(d\) and log height \(O_f(d^3\log(2M))\): substitution increases coefficient \(\ell^1\) norm by at most \(C_f^d\) apart from the initial number of monomials, already absorbed here.

If all \(R_{ij}\) share a root \(\tau\in\mathbb C\), then \(E_\tau\mid F\) in characteristic zero. Absolute irreducibility of \(F\) implies \(F\) is a scalar times \(E_\tau\) (including if \(E_\tau\) itself were reducible, in which case such divisibility is impossible). Thus all true assigned points have the same score \(\tau\), at most one in the present score color. A polynomial identically zero remainder in \(U\) also falls into this impossible case.

Otherwise choose a nonzero \(R_{ij}=R_1\). If constant, it is already a nonzero witness. If not, for each of its at most \(d\) roots some \(R_{ij}\) does not vanish there. An integer combination \(R_2\) of the \(R_{ij}\) with coefficients in \(\{0,\ldots,d\}\) can avoid all such vanishing: for each root and all other coefficients fixed the bad fraction is at most \(1/(d+1)\) in a suitable coordinate. The univariate resultant \(C_F=\operatorname{Res}(R_1,R_2)\) is a nonzero integer; the Sylvester determinant gives
\[
 \log(2+|C_F|)\ll_f d^4\log(2M).
\]
If \(E_t\mid F\bmod p\), all \(R_{ij}(t)=0\bmod p\), so \(p\mid C_F\). This necessity also holds when degrees drop modulo \(p\), by the resultant identity in the coefficients. Consequently at most \(\mathcal L d^4\) primes in the bank can carry this fixed true curve. At each such prime at most \(d/3\) distinct smooth \(E_t\)'s divide the nonzero reduction of \(F\), as they are pairwise non-associate irreducible cubics. The same primitive physical curve therefore occurs at most \(\mathcal L D^5\) times among the surviving curve labels.

## 3. Marked crossings, not ordinary incidences

Choose just the richest surviving label for each distinct \(F\), recovering the discarded mark weight at cost a factor \(\mathcal L D^5\). Let \(C\le O(NnD)\) denote the number of distinct retained curves. Under a generic real linear change of coordinates no retained line is vertical, every factor of degree \(d\) has a nonzero constant coefficient of \(Y^d\) (so no root escapes at finite horizontal position), and all physical points have distinct first coordinates. Critical or singular points of a nonlinear \(F\) occur among \(F=\partial_Y F=0\), at most \(d(d-1)\) real points, because the derivative is nonzero and coprime to the absolute factor. Splitting the first axis at their first coordinates gives \(O(d^3)\) smooth simple graph arcs, by the implicit function theorem for simple real roots and the bounded number of roots in each open strip. At each splitting coordinate at most \(d\) additional \(F\)-points are omitted, also \(O(d^3)\). This proves, including loops and all singularities, that the number of marks minus \(O(CD^3)\) is bounded by the number of graph edges obtained by joining consecutive **marked** points along each simple arc.

Two distinct vertices \(P,Q\) can be the endpoints of parallel edges only if both marks lie in a single originating cell \((p,t)\). Then \(p\mid (s(P)-s(Q))\ne0\); there are at most \(\mathcal L\) such primes. Because a point was assigned to just one factor within a cell, there is at most one such curve for each prime. Thus graph edge multiplicity is at most \(\mathcal L\); notice that unmarked incidences, even many of them, are not counted.

Two distinct physical curves have at most \(D^2\) intersections by Bézout. Edges within a curve have disjoint interiors. This supplies a drawing with \(O(D^2C^2)\) crossings after the usual local perturbation: in a small disk about any intersection or unmarked vertex lying on an edge, there are at most two incident arc pieces per curve. Reconnect each arc inside its disk while avoiding the interior vertex if it is not its endpoint; this costs at most a constant number of crossings per pair of involved curves in that disk. If just one curve passes through an unmarked graph vertex with no drawing edge at all, an unpaid local avoidance suffices. Otherwise that point is indeed an intersection with another involved curve. Edges that share an endpoint can be drawn to that endpoint, and tangent or multiple intersections can be made transversal or removed by this finite local operation. This argument needs no bound on *unmarked* point–curve incidences through an arbitrary point.

Székely's crossing lemma for multigraphs gives
\[
 I_{\rm distinct}\ll \mathcal L^{1/3}D^{2/3}B^{2/3}C^{2/3}
      +\mathcal L B+D^3 C .
\]
Indeed for more than \(O(mB)\) edges and multiplicity \(m\), the crossing number has lower bound \(c E^3/(mB^2)\); below it the linear term pays. A primary exposition is [Székely, *Crossing Numbers and Hard Erdős Problems in Discrete Geometry* (1997)](https://doi.org/10.1017/S0963548397002976), with an explicit multigraph formulation in [Backman–Croot–Hamel–Hart, proof of Theorem 1](https://ecroot.math.gatech.edu/perturbed3.pdf); the adjacency graph here is explicitly defined by the marks rather than by all physical incidences. Use \(C\ll NnD\) and the factor \(\mathcal L D^5\) for repeated physical curves. This gives the last three terms of (1), with the main factor actually \(D^{19/3}\) rounded upward to \(D^7\).

## 4. True four-root bins, old marks, and physical eighth-moment weight

Let \(\mathcal R_z=\{(x_1,\ldots,x_4)\in A^4:\sum_i f(x_i)=z\}\), \(r_z=|\mathcal R_z|\), and \(T=\sum_zr_z^2\). For any fixed choice of two slots, relabel them as the first pair and put
\[
 Y_z=\{(x,y)\in A^2:\ z-s(x,y)\text{ has a true two-root representation in }A\}.
\]
Apart from the central two-root score, each actual \(s\) has at most \(\mathcal L\) true ordered roots pairs. To see it directly, shift each root to \(u=3ax+b\); after clearing fixed denominators the score minus its central value \(2f(-b/(3a))\) factors as \((u+v)(u^2-uv+v^2+\text{constant})\), up to fixed nonzero rational scale. A nonzero integral numerator fixes \(u+v\) to a divisor menu and then a quadratic fixes at most two pairs. At the central score the same factorization gives \(O_f(n)\) representations (the line \(u+v=0\), and a fixed conic has at most two second coordinates for each first coordinate).

Remove four-root words where either of the two paired scores is central, only when the central score is an actual integer. Their count \(b_z\) at each total \(z\) is at most \(2r_2(s_0)r_2(z-s_0)\). The sum \(\sum_z b_z^2\ll_f\mathcal L n^4\): the central \(z=2s_0\) pays \(O(n^4)\), all other terms use the divisor cap and at most \(n^2\) values of \(z\). Therefore the true eighth-moment weight of words meeting this deletion, on either shore, is \(\ll_f\mathcal L n^2\sqrt T\) by Cauchy–Schwarz. Remove exactly these exceptional summands, not every \(z\) that can admit one. After removing them, \(r_z^\circ/B_z\in[1,\mathcal L]\), where \(r_z^\circ\) is the surviving four-root count and \(B_z\) the surviving physical prefix size. Also \(r_z-r_z^\circ=b_z\).

Consider \(T\ge n^{5+\delta}\), \(0<\delta\le1\), in the polynomial-height regime. Further remove the actual totals with \(r_z^\circ\le n^{1+\delta/2}\); their two good shores cost at most \(n^{5+\delta/2}\) by \(\sum_z r_z^\circ\le n^4\). A heavy \(z\) now has \(B_z\ge n^{1+\delta/2-o(1)}\). Split \(Y_z\) into at most \(\mathcal L\) colors within each actual score's ordered representations so that the native score is genuinely injective in each color; apply (1) per color and sum using \(\sum B_j^{2/3}\le \mathcal L^{1/3} B_z^{2/3}\). Errors \(Nn\) per color still fit \(\mathcal L\); one may instead delete the tiny colors. Each physical prefix is weighted by at most \(\mathcal L\) actual complementary pairs, and by \(r_z^\circ\) for the opposite four-root shore. These are precisely the physical multiplicities, not independent residue lifts. For the safe degree \(D\le n^{\delta/100}\) and raw cap \(K=n^{\delta/32}\), (1) yields total eighth-moment bad weight averaged over \(p\)
\[
 \frac1N \sum_{p\in\mathcal P}\sum_{z,t} r_z^\circ\, b_{z,t}^{\rm curve}
 \ll_{f,C_0} n^{-\delta/40+o(1)} T. \tag{3}
\]
Here \(b_{z,t}^{\rm curve}\) counts true surviving four-root words at \(z\) whose prefix is on the freely chosen degree-\(D\) polynomial for \((z,p,t)\), \(t=s(x_1,x_2)\bmod p\). Markov permits the upper bound \(n^{-\delta/100+o(1)} T\) separately for all but a fraction \(n^{-\delta/100+o(1)}\) of native primes; a second Markov estimate in \((z,t)\) is with respect to the actual weight \(r_z^\circ r_{z,t}^\circ\), not to the bare number of cells. The harmless power \(\delta/100\) can absorb union over the six choices of actual slots and a bounded number of polynomials per cell (or their product if the degree budget permits).

For the signed original signal, one can transfer (3) to a same-prime weighted diagonal mark without comparing its scale wrongly to \(T\). The following weighting is due to the parent line. Use the relevant physical ledger \(r_z,r_{z,t}\) (with or without deletions as appropriate) and for \(r_z>0\) set
\[
 \lambda_{z,t}=\frac{r_z}{r_z+p r_{z,t}}.
\]
Then \(\sum_t\lambda_{z,t}^{-1}=2p\) exactly (include empty cells), and \(\lambda_{z,t}r_{z,t}\le r_z/p\). For original shore amplitudes \(U_{z,t}=\sum_{\mathbf x\in\mathcal R_{z,t}}\xi(\mathbf x)\), \(|\xi|\le1\), the weighted Cauchy bound at this **same** prime is
\[
 \sum_{z,t}\lambda_{z,t}|U_{z,t}|^2
 \ge(2p)^{-1}\sum_z\Big|\sum_t U_{z,t}\Big|^2.
\]
Deleting any \(b_{z,t}\) true words from a bin changes the left side by at most \(2p^{-1}\sum_{z,t}r_z b_{z,t}\), keeping the original weights fixed. Thus the deletion here costs \(n^{-c\delta+o(1)}T/p\), while \(\sum_z|\sum_tU_{z,t}|^2\) can be the preexisting signed overlap \(H(d)\) at the original actual shift (the phase's score pair need not be the native mark pair). In contrast the unweighted absolute diagonal stock can oversample heavy cells; (3) alone is not directly a relative loss bound for an arbitrarily selected original \(T/p\)-sized subset.

This proves that for typical native \(p\), almost the whole properly weighted original stock survives **any one** adversarial low-degree physical prefix curve per true-score cell. It says nothing yet about why a particular modular entropy loss yields such a curve, about independent cuts in three or more coordinates, or about the central additive-energy cancellation needed to close the unrestricted theorem.
