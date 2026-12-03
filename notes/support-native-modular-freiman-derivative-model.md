# Full approximate-group one-port action in the native residue model

**Obstruction, not an exact-strip example.** Even the full simultaneous **many-direction** low-difference score–phase graph can occur with two distinct fixed physical source chords and root-private genuine target records in the pure-cube native residue model. Both multiplicative and additive derivatives are nontrivial. The records can be realized by positive distinct CRT-lifted integer roots in two true prime rows, but their actual exact \(h\) and actual exact score displacements are not prescribed. In particular the low-doubling integer scores used in the model are only CRT score proxies. This tests the inference from modular Freiman structure to arithmetic contradiction, not the exact-score C01 theorem.

## 1. Setup and statement

Take \(f(X)=X^3\), a sufficiently large \(q\equiv2\bmod3\), an independent inert \(p\ge q\), and \(L\) with \(1\ll L\le q^{1/2-\epsilon}\) for any fixed \(\epsilon>0\). In \(\mathbf F_q\) fix source chords \((1,2),(3,4)\), and use the actual \((\zeta,\theta)\) labels (1) in [the one-port typing note](support-native-one-port-derivative-residue-no-go.md). There exist common \(\alpha,\tau\in\mathbf F_q^\times\), \(r\in\mathbf F_q^\times\) of order \(>2L\), and at each center offsets \(A,B,S_0\) with \(B\ne0\), such that for \(\gg L\) different indices \(j\in[1,L]\) there are actual four-root residue records
\[
 (a_j,v_j;z_j,w_j),\qquad
 P(a_j)+P(z_j)=P(v_j)+P(w_j)=S_0+\tau j\bmod q
\]
and their genuine first-port labels obey
\[
 (\zeta,\theta)(a_j,v_j)=(A+\alpha j,\ B r^j).
\tag{1}
\]
All records on both shores can be made mutually signed-root-private and use unique columns. Their centers can be completed to actual four-root records avoiding the same used roots and columns. If both score rows of each record are then prescribed independently at \(p\), all these data can be realized with positive integer roots bounded by \(pq\), with signed root and score injectivity at both primes (cubing is a bijection). At any fixed \(p\asymp q\) in range the ambient signed clean root set can be enlarged, if desired, to \(\asymp q\) by appending independent unused signed residues modulo both primes; the selected cells themselves are distinct. No claim is made that every selector would choose them.

One may take \(\tau=p\bmod q\ne0\). Then the canonical CRT residue of the upper score has the integer proxy
\[
 T_{e,j}=T_{e,0}+pj,\qquad T_{e,0}\equiv i\bmod p,\quad T_{e,0}\equiv S_{0,e}\bmod q.
\tag{2}
\]
The chosen additive lifts in (2) are free **proxies**, not the actual integer scores. Even the product-group graph of these chosen proxies and true modular \((\zeta,\theta)\) has a joint difference set of size \(O(L)\) both within the shores and across them. For \(\gg L\) nonzero directions \(d\), each center simultaneously has \(\gg L\) genuine residue record pairs with proxy shift \(pd\) and common physical derivative
\[
 (\alpha d,r^d).
\tag{3}
\]
In particular neither coordinate is identically a principal derivative in this family. The genuine arithmetic conclusions of [C01's joint score-label BSG](https://github.com/Su-long-ai/math/blob/911d8732737c6fec97fd707cc291643f9674d2de/checkpoints/c01-joint-score-label-bsg-carrier.md) require the exact score coordinate itself, which this model does **not** claim.

## 2. Probabilistic construction without randomizing the native formulas

On each center use the regular active domain from §2 of the one-port typing note: it has \(\asymp q^2\) signed-clean chords, and every phase pair has \(O(1)\) preimages. In particular its phase image has density bounded below in \(\mathbf F_q\times\mathbf F_q^\times\). Exclude signed equalities with both centers' fixed active roots. Choose \(\alpha,r\) independently uniformly nonzero, and then choose \(A,B,S_0\) independently per center, uniformly in the residue fields in their indicated unit or additive roles. For each position \(j\), if the phase target in (1) is in the image, use one candidate true active chord. The remaining true q roots are forced by
\[
 P(z_j)=S_{0,e}+\tau j-P(a_j),\qquad
 P(w_j)=S_{0,e}+\tau j-P(v_j).
\tag{4}
\]
These are unique by inert cubing. Conditional on the common \(\alpha,r\), each phase target is uniform because of the offsets, and each center has expected \(cL\) hits for some fixed \(c>0\). Hit counts are bounded by \(L\); hence each is at least \(cL/2\) with probability bounded below independently of the common \(\alpha,r\). The two center offset choices are independent conditional on \(\alpha,r\), so both hit counts are simultaneously large with a probability bounded below. This is not claiming independence between the \(L\) sites within a single center.

At any given site, a repeated signed root between an active root and one of its companion roots in (4), or an opposite sign coincidence between the two companions, imposes at most a bounded number of \(S_0\) values once the active choice is fixed. Ordinary equality of the companions would force equality of active roots because the cubic is injective. The same \(O(1/q)\) bound covers a zero companion root or any previously prescribed center root. Thus the expected total of such deletions is \(O(L/q)\). We can count conflicts over all possible active preimages and then select arbitrary preimages at retained sites.

For distinct \(j,k\) in one center, the probability of two specified regular active chords hitting the two prescribed group labels is \(O(L/q^4)\). Indeed the two additive labels are jointly uniform subject at most to a distinctness condition, and fixing two multiplicative labels restricts \(r^{k-j}\), which has at most \(\gcd(k-j,q-1)\le L\) solutions for \(r\). Independence across the additive and multiplicative choices gives the bound. For two centers, separate offsets make the corresponding probability \(O(q^{-4})\) conditional on the common slopes.

* An active–active signed alias at two sites leaves \(O(q^3)\) ordered active pairs, hence has probability \(O(L/q)\) in one center and \(O(1/q)\) across centers.
* An active–companion alias fixes one linear value of \(S_0\) after the active choices, hence has the same bound using \(O(q^4)\) ordered active pairs.
* For a companion–companion **same-sign** equality in one center, the two underlying active individual scores differ by exactly \(\tau(k-j)\) in the residue field. Once one active endpoint is specified, the other raw endpoint is determined by cubic injectivity. This again leaves \(O(q^3)\) active pairs. An opposite-sign equality instead fixes one value of \(S_0\), since \(q>2\). Across centers the two \(S_0\)'s are independent and either sign imposes one linear equation.
* Cross-center equal score columns cost \(O(L^2/q)\) in expectation; the same-center columns are distinct because \(\tau\ne0\).

The very same deletion can ensure that **all binary-pair gap-norm colors** \(\nu(a,z)=(a+z)(a-z)^2\) in the retained records are different modulo \(q\). Within one record their common score and the gap-norm equality force equal \(s^3\), hence equal sums \(s\) by inertness, hence the same unordered pair by the quadratic reconstruction; this was already excluded. Across sites \(j,k\) in one center, freeze the two relevant active endpoints \(a,a'\). Their companion roots satisfy
\[
 z'^3-z^3=\tau(k-j)-(a'^3-a^3)=D_1.
\]
If \(D_1=0\), injectivity gives the already counted repeated companion. Otherwise this is an absolutely irreducible smooth Fermat cubic over the algebraic closure. Using its equation, \(\nu(a,z)=\nu(a',z')\) becomes a **nonzero quadratic** in \((z,z')\), since \(a,a'\ne0\) and
\(\nu(a,z)=a^3-a^2z-a z^2+z^3\). Hence Bézout gives at most six \(S_0\)'s after the active choices, which again costs \(O(L/q)\) per pair. Across centers the companions are independently uniform given the active choices and each gap-norm equation has at most three choices for the second companion for each first. This is exactly the physical color in the [original branchpoint collision cut](support-native-divisor-branchpoint-rectangle-pruning.md), not an arbitrary extra label. Two center families can reserve their own finite companion colors at the start, or avoid all used colors through the same degree-three rule at the end.

Summing over all pairs gives \(O(L^3/q)=o(L)\) expected conflicting slots. The set of \(r\)'s of order \(\le2L\) has size \(O(L^2)\), so it has probability \(o(1)\). There is therefore a realization with both hit counts \(\gg L\), order \(>2L\), and only \(o(L)\) conflicting pairs or sites. Deleting the vertices of these conflicts leaves both lists of size \(\gg L\). A finite number of new disjoint center companions can also be reserved at the start or supplied from fresh columns afterwards; at each added center only \(O(L)\ll q\) column or root choices are forbidden. The independent \(p\)-row completion and CRT lift are exactly as in the one-port typing note: choose the \(p\)-residues of both active endpoints for each record, then cubing fixes the two \(p\) companions from the two prescribed \(p\) rows; each previously used signed root forbids \(O(1)\) choices.

## 3. Simultaneous directions and what the model does not do

Let \(J_0,J_1\subset[1,L]\) be the two retained index sets, each of size \(\gg L\). For their true integer index shift multiplicities \(r_i(d)\), cross energy gives
\[
 \sum_d r_0(d)r_1(d)
 =\sum_v |J_0\cap(J_1-v)|^2
 \ \gg L^3
\]
by Cauchy over \(O(L)\) possible \(v\). The \(d=0\) term is at most \(L^2\) and each \(r_i(d)\le L\), so \(\gg L\) nonzero \(d\)'s have both multiplicities \(\gg L\). For each such \(d\), (1) gives the common native phase derivative (3) on all those same physical q pairs. Equations (1)–(2) give the claimed affine/geometric model in the joint proxy group, as every joint difference is determined by one integer \(j-k\) and a fixed offset. It is not just one matching with an isolated derivative label.

The actual integer score in a CRT-lifted record is \(f(a_j)+f(z_j)\), not (2). It merely has the same \(p,q\) residues. Likewise we only impose that each actual nonzero score level be divisible by \(q\), not that all levels be the same integer. Thus an argument using true exact score differences, the common exact \(h\), their divisor masks, or the mixed quotient-lift identities is outside this countermodel's scope. In particular the actual positive/signed scalar theorem is not refuted. But any attempted contradiction that uses **only** the local residue equations, root privacy and simultaneous modular score/phase nonexpansion must address this family.

The [regression](../experiments/check_support_native_modular_freiman_derivative_model.js) uses three real inert prime pairs, reconstructs native phases and CRT memberships directly, and reports several common directions on each model with true mutually distinct q gap-norm colors. It separately checks that the integer scores do not have the purported common exact shift or level; this failing check would be essential, not cosmetic, if the construction were claimed as an example on the original exact branch.
