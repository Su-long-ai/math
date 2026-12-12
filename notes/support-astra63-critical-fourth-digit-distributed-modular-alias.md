# Critical fourth-digit modular aliases with diagonal ordinary moment

**Proved, at genuine critical height, every fixed cubic.** Let \(f\in\mathbb Z[X]\) have degree three. Fix \(3<\kappa<4\); take any sufficiently large prime \(p\) and a prime \(\ell\asymp p^{\kappa-3}\), with \(q=p^3\ell\). The same conclusions hold at \(\kappa=4,\ q=p^4\), and at \(\kappa=3,\ q=p^3\). There is a set \(A\subset(p^2/2,p^2]\cap\mathbb Z\) with \(n=|A|\asymp p\), no repeated residue modulo \(p\), such that
\[
  T_8(A)=p^{4+o(1)}, \qquad
  D_8(q;A)=D_8^{\rm proper}(q;A)\,(1+o(1))
           =p^{9-\kappa+o(1)} .
\]
Here \(D_8\) counts the score conservation **modulo** \(q\), and proper requires eight different actual roots, not merely a relabeling of multisets. There is one and the same \(A\) throughout. At literal \(p^4\), genuine roots with diagonal-scale ordinary moment have fifth-scale modular proper inventory. At any fixed depth \(\kappa<4\) down to 3, this is a **fixed-power modular excess** and still no exact excess. In addition, the genuine high spectrum on this finite grid contains \(p^{1-o(1)}\) frequencies at which the magnitude is at least \(0.9n\); for any specified fixed rank \(d\), they cannot be covered by a subpower number of cyclic rank-\(d\) progressions each of formal volume at most \(p^{5/4}\).

This supersedes the depth boundary of the previous single-angle composite construction, without changing its claims. It does not disprove a universal \(D_8(p^4)\ll p^{5+o(1)}\) on arbitrary transversals and does not solve the ordinary upper bound. Section 4 accounts for the original exact tuples without assuming random roots independently of the same angular marks.

## 1. Angular construction and positive transversal coverage

Put \(r=\lfloor\sqrt{\log p}\rfloor\), taking \(p\) large enough that \(r\ge1\). Independently sample \(r\) pairs \(k_i,b_i\) uniformly from \((\mathbb Z/q)^2\). Let \(I\) be a cyclic interval of \(W\) consecutive residues, centered within one grid unit of zero. Choose \(W\) a multiple of \(p\ell\) in the composite case or \(p\) in the prime-power case, with \(W=q p^{-1/r}+O(p\ell+p)\). Write \(\rho=W/q\); then \(\rho^r=(1+o(1))/p\).

Only consider raw roots \(x\in(p^2/2,p^2]\) for which \(f'(x)\) is a unit modulo every prime divisor of \(q\). Call \(x\) eligible if \(k_i f(x)-b_i\in I\bmod q\) for all \(i\). Almost every \(p\)-class is permitted; each permitted class contains \(\asymp p\) permitted genuine roots, because \(f'\) has degree two and the progression in a \(p\)-class runs uniformly modulo \(\ell\) up to an endpoint. Choose one eligible root from each nonempty class (for instance the smallest).

For distinct roots \(x,y\) in the same permitted raw \(p\)-class, \(v_p(f(x)-f(y))=1\), since \(v_p(x-y)=1\) and \(f'(x)\not\equiv0\bmod p\). If \(g=\gcd(q,f(x)-f(y))\), then \(g\mid p\ell\) or \(g=p\). At one angle the difference \(k_i(f(x)-f(y))\) is uniform over \(g\mathbb Z/q\); independently the first marked score is uniform on \(\mathbb Z/q\), by the uniform center. The interval has exactly \(W/g\) representatives per class modulo \(g\), so the pair mark probability is exactly \(W^2/q^2\). Across all angles, candidates in one raw class have pairwise independent marks. Each permitted class has an expected number of hits bounded above and below by positive constants; its second moment is at most its mean plus its mean squared. Thus a positive proportion of all \(p\)-classes is covered in expectation, and with a fixed positive probability at least \(c p\) are covered. No independence between raw classes is needed.

## 2. Genuine high amplitudes, and dispersion on the fourth-digit grid

Take \(J=\lfloor 1/(100 r\rho)\rfloor\) and consider all \(\sum_i u_i k_i\bmod q\) with \(|u_i|\le J\). By the mark conditions, after a common rotation, each summand in \(F(\sum_i u_i k_i/q)\) has argument at distance at most \(2\pi(rJ\rho+O(rJ/q))\) from zero. Thus every such frequency has magnitude at least \(0.9n\). Here \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), with the **actual integer** scores of the same chosen roots.

With probability \(1-o(1)\) the combinations are distinct. For each nonzero difference vector \(u\) with \(|u_i|\le 2J=p^{o(1)}\), some coefficient is a unit for every prime divisor of \(q\), and its sum on independent uniform \(k_i\)'s is uniform modulo \(q\). The union bound over \(p^{1+o(1)}\) difference vectors suffices. The number of combinations is \((2J+1)^r=p^{1-o(1)}\). Therefore
\[
 D_8(q;A)=q^{-1}\sum_{h\bmod q}|F(h/q)|^8\ \ge p^{9-\kappa-o(1)} .
\]

Here is a stronger check that the frequencies are not just a low-rank short progression in disguise. Fix \(d\) and choose an integer \(s>10d+4\). A chart of rank at most \(d\) has \(d\) generators and side lengths whose product is at most \(p^{5/4}\) (pad with singleton sides). Its difference set has at most \(2^d p^{5/4}\) elements and does not depend on the translate. There are at most \(q^d p^{5d/4}\) possible descriptions of such difference sets. Given any \(s+1\) affinely independent coefficient vectors in \([-J,J]^r\cap\mathbb Z^r\), some \(s\times s\) minor of their differences is a nonzero integer of height \(p^{o(1)}\). It is a unit at every prime divisor of \(q\). Thus their \(s\) differences of images are jointly uniform modulo \(q\). The probability any such chart contains any such tuple of images is at most
\[
 (2J+1)^{r(s+1)}\,q^d\,p^{5d/4}\left(\frac{2^d p^{5/4}}q\right)^s
 =o(1);
\]
the exponent is bounded by \((\kappa+5/4)d+1+(9/4-\kappa)s+o(1)<0\). All coefficient points in any one chart consequently lie in affine dimension at most \(s-1\), so coordinate projection bounds their number by \((2J+1)^{s-1}=p^{o(1)}\). This proves the asserted dispersion for each fixed \(d\). It concerns finite-grid high angles, not their dominance in the continuous ordinary moment; thickening each by a guaranteed \(O_f(p^{-6})\) gives only \(p^{3-o(1)}\) in that moment.

## 3. Ambient congruence estimates

Use \(G(t)=\sum_{1\le x\le p^2,\ p\nmid f'(x)} e(t f(x)/q)\), over the full box, imposing only the \(p\)-part of the derivative filter. Parseval gives \(q^{-1}\sum_t|G(t)|^2\ll p^2\): each score has at most three simple roots modulo \(p^3\) or \(p^4\), and the raw interval is shorter than that modulus. The same holds when a Fourier argument is multiplied by a unit or its sign is changed.

For a character of conductor \(m\) with \(p^2\le m\ll p^4\), the classical cubic Weyl inequality gives \(G(t)\ll_{f,\epsilon}p^{3/2+\epsilon}\), since the rational leading phase has denominator \(m\), the sum has length \(p^2\), and removing bad raw \(p\)-classes costs \(O_f(p)\). For conductor \(p\), or \(p\ell\) in the composite case, the same bound follows by completion: every complete Fourier coefficient of the periodic function has magnitude \(O_f(\sqrt m)\), by the Weil bound for a cubic plus a linear term, CRT, and deletion of at most two classes at \(p\). Completion over a length-\(p^2\) interval gives \(O_f(p^2/\sqrt m+\sqrt m\log(2m))\). For conductor \(\ell\) alone, the corresponding bound is \(O_f(p^2/\sqrt\ell+\sqrt\ell\log(2\ell)+p)\ll p^2/\sqrt\ell\), since \(\ell\ll p\) and the \(p\)-filter can be deleted at cost \(O(p)\). The zero conductor is trivial. These are the usual Weyl and Weil bounds, not estimates on the selected transversal.

For \(t=3,4\), any diagonal congruence in \(t\) genuine full-box roots
\[
          c_1 f(x_1)+\cdots+c_t f(x_t)\equiv b\bmod q
\]
with all \(c_j\) units has at most \(p^{2+3(t-2)/2+o(1)}\) solutions, uniformly in \(b\). Use two Parseval factors and \(t-2\) supremum factors at all large conductors. The small conductor \(\ell\) and zero together contribute \(O(p^{2t-3})\) in the composite case (using \(q^{-1}\ell=p^{-3}\)), or zero alone contributes at most this in the prime-power cases. In particular the three- and four-root exponents are \(7/2\) and \(5\). The full-box eighth modular moment at \(q\) is at most \(p^{16-\kappa+o(1)}\): the ordinary zero term has that size bound, the high conductors are at most \(p^{11+o(1)}\) by Parseval and six supremum factors, and the \(\ell\)-only conductors contribute at most \(p^{13}\ell^{-4}\) in the composite case.

## 4. Counting the same actual marked tuples

For a fixed **proper** octet \(x_1,\ldots,x_8\), write \(s_j=f(x_j)\). Let \(L=\lfloor(10\rho)^{-1}\rfloor\) and let \(k\) be the rational rank of the short relation vectors
\[
 \left\{a\in[-L,L]^8\cap\mathbb Z^8:
        \sum_j a_j=0,\ \sum_j a_js_j\equiv0\bmod q\right\}.
\]
We use \(k\) here for rank, not for one angular numerator. For an ordinary or modular balanced octet the vector \((1,1,1,1,-1,-1,-1,-1)\) is one of the short vectors, so \(k\ge1\). A nonnegative scaled Fejér kernel of degree at most \(L\) majorizes the indicator of the mark arc on the unit circle and has Fourier coefficients \(O(\rho)\). To see this, the normalized kernel \(L^{-1}|\sum_{j=0}^{L-1} e(jt)|^2\) is bounded below by a positive constant times \(L\) on that arc. Averaging the product of eight majorants over one uniform angle and center retains only the displayed relations (the sum of coefficients has height \(<q\)). A linear \(k\)-dimensional subspace contains at most \((2L+1)^k\) such vectors, by projection to \(k\) pivot coordinates. Independence of the \(r\) angular pairs thus gives the upper probability
\[
     \Pr(\text{all eight roots eligible})
       \le (C\,\rho^{8-k})^r
       =p^{-(8-k)+o(1)}.
\]
Selection can only decrease this probability.

For any \(k\), enumerate all matrices of \(k\) independent short rows, an overhead \(p^{o(1)}\). Their nonzero minors have height \(p^{o(1)}\), below every prime divisor of \(q\), so a rational pivot minor is a unit. Solve the \(k\) pivot scores as linear forms in the \(8-k\) free scores modulo \(q\). Every nonzero coefficient of these solved forms is again a unit, by the same bound on its Cramer's-rule numerator. Each determined score has at most 9 admitted raw lifts: there are at most three simple roots per prime, Hensel and CRT apply, and the box is shorter than \(q\). The trivial resulting count is \(p^{2(8-k)+o(1)}\); for \(k\ge4\), weighting by the mark probability gives at most \(p^{4+o(1)}\).

The balanced sign vector belongs to the rational span of the chosen rows. Thus **every free coordinate occurs in at least one pivot score's linear form**: an omitted coordinate gives an all-zero column in the row matrix, contradicting its nonzero coefficient in the balanced relation. When \(k=3\), there are five free coordinates. If one pivot form uses at least three, fix the other two free roots and use the four-root bound of §3 on three free roots plus that pivot; it costs \(p^{4+5+o(1)}\). Otherwise every form uses at most two free coordinates. Since the three supports cover five, two size-two supports must be disjoint: with total incidence 5 everything is disjoint, and with total incidence 6 there can be at most one overlapping pair. Apply the three-root bound to each disjoint pair and its pivot, and spend \(p^2\) for the fifth free root. Again the cost is \(p^{9+o(1)}\). With the mark probability \(p^{-5+o(1)}\), this gives \(p^{4+o(1)}\) in both cases.

For the **true** moment and \(k\le2\), use Hua's eighth moment inequality for the full ordinary length-\(p^2\) cubic sum: there are at most \(p^{10+o(1)}\) ambient octets, before the mark probabilities \(p^{-7+o(1)}\) or \(p^{-6+o(1)}\). This proves the proper ordinary expectation is at most \(p^{4+o(1)}\).

For the modular moment use instead, at \(k=1\), the full-box modular eighth moment from §3 and then \(p^{-7+o(1)}\). At \(k=2\), the two pivot rows cover six free coordinates, so one uses at least three. Fix the other three free roots and apply the four-root congruence bound, giving \(p^{11+o(1)}\), then multiply by \(p^{-6+o(1)}\). Rank 3 and higher have already been treated identically. The proper modular expectation is at most \(p^{9-\kappa+o(1)}\).

## 5. Intersection of the conclusions

Markov makes both proved upper bounds, with a further \(p^{o(1)}\) multiplier tending sufficiently slowly to infinity, hold with probability \(1-o(1)\). They thus intersect positive coverage from §1 and the high-probability proper high-spectrum and dispersion from §2. Tuples with any repeated actual root contribute at most \(28n T_8^{3/4}\) in the ordinary moment, and \(28n D_8^{3/4}\) in the modular moment. Indeed fixing a pair of equal slots bounds its contribution by \(n\int|F|^6\), or its discrete mean, also for same-sign slots by replacing the double phase factor in absolute value. Hölder proves the stated estimates. Consequently the full ordinary moment is \(O(p^{4+o(1)})\), with its matching diagonal lower bound, and modular repeats are \(o(D_8)\) by §2.

This conclusion remains on the original physical roots \(x\in(p^2/2,p^2]\), for the fixed original polynomial. Another way to state the depth obstruction: using even a proper, genuinely high-dimensional high-angle modular winner alone on a **single** original fourth-digit scale cannot supply the desired true integer mass. A missing argument must retain the exact conservation, not declare it from the modular ledger.

## 6. True displaced correlation and finite evidence

Shrink the common coefficient range \(J\) of §2 by a factor \(\log p\). It still yields \(p^{1-o(1)}\) distinct, dispersed frequencies, and now for each such \(u=\sum_i u_i k_i/q\) there is a common unit complex number \(c_u\) with
\[
             \sup_{x\in A}|e(u f(x))-c_u|\ll 1/\log p .
\]
In the \(q=p^4\) case all nonzero displacements can be required to have full denominator \(p^4\): for each nonzero coefficient vector the probability of a numerator vanishing modulo \(p\) is exactly \(1/p\), and this box has \(o(p)\) vectors. In the composite case the expected fraction of nonprimitive numerators is \(O(1/p+1/\ell)\), so all but a vanishing fraction can still be required to have exact denominator \(q\). The additional high-probability events intersect the same coverage and Markov events.

This gives a statement for the **real ordinary** displaced correlation
\(H(u)=\int_0^1|F(\theta)|^4|F(\theta+u)|^4\,d\theta\), without assigning artificial modular weights to it. Expanding the weighted ordinary eighth moment and taking absolute values termwise shows
\[
        \|F(\,\cdot+u)-c_uF\|_8\ll T_8^{1/8}/\log p .
\]
Therefore
\[
 T_8-H(u)=\tfrac12\||F|^4-|F(\,\cdot+u)|^4\|_2^2
                \ll T_8/(\log p)^2 .
\]
Moreover each actual conserved word's oscillatory factors from any bounded balanced combination of its slots are individually within \(O(1/\log p)\) of 1. This is a genuine common-phase construction **at diagonal ordinary scale**, not a positive fifth-scale supply of proper ordinary words or a statement that old native offsets of denominator \(p\) can be near-maximal under true excess.

[Same-root GitHub Actions regression](https://github.com/Su-long-ai/math/actions/runs/48993781346/job/150694114188) verified exact one-angle pair marks at \(q=625,875\), including gcd \(p\ell\), and two nonpure cubics. At \(p=257,\ q=p^4,\ f=x^3+2x\), 118 eligible classes supplied 112 actual roots, all nine two-angle grid points had relative amplitude at least \(0.9870761\), and the **eight-distinct** ordinary / mod \(p^4\) / mod \(p^3\) counts were \(9{,}216\ /\ 265{,}750{,}272\ /\ 1{,}231{,}276{,}032\). At \(p=251,\ell=41,\ f=2x^3-x^2+3x+1\), 121 classes supplied 112 actual roots, minimum relative amplitude was \(0.9871254\), and the corresponding ordinary / mod \(q\) / mod \(p^3\) counts were \(1{,}152\ /\ 1{,}716{,}873{,}984\ /\ 1{,}848{,}632{,}832\). Full ordinary counts were \(3{,}676{,}326{,}928\) and \(3{,}676{,}317{,}712\). These finite two-angle fixtures check the construction and the distinction between proper modular conservation and true conservation; they do not test the growing-rank asymptotic quantifiers.

## 7. A true thin-row receiver, and why it cannot recognize the aliases

On any genuine raw transversal \(A\) in the critical box, set \(c=(1,1,1,1,-1,-1,-1,-1)\). Let \(a\) be one integer row of coefficient height less than \(\tfrac14\min_{p'|q}p'\), not a scalar multiple of \(c\). On the original exact proper octets impose one additional congruence \(a\cdot(f(x_j))\equiv b\bmod q\), with any prescribed \(b\). This costs at most \(M^{o(1)}n^5\).

Here is the proof for every possible row. There are at most two bad \(p\)-classes for \(f'\) (and similarly at \(\ell\)); one may directly handle a bounded number of bad raw letters by fixing one such letter first, then five others and solving the exact last binary equation. For the prime-power case these are indeed a bounded number of letters by transversality. For the composite version of this receiver assume the same simple-root restriction at \(\ell\) as our construction. For a fixed \(f\) and positive raw inputs, the exact binary sum or difference with a prescribed score costs \(M^{o(1)}\) proper pairs: translate to the common depressed cubic and factor the difference, or the sum after subtracting the doubled central constant. Each nonzero divisor allows at most two roots of a quadratic. Zero constant in the difference gives the prohibited diagonal or boundedly many bounded-root pairs, and in the sum it gives two complementary centered raw inputs of bounded sum, or a fixed positive-definite quadratic equation.

Normalize the row by \(\lambda_j=a_j/c_j\). If two normalized coefficients coincide, subtract this multiple of the exact row. The two slots disappear from the modular equation. Fix five of the other six slots, keeping one with a nonzero coefficient undetermined. The latter slot is found by the unit and Hensel tests; then use the exact binary sum or difference to pay the two erased slots. This costs \(M^{o(1)}n^5\).

Otherwise the eight coefficients are distinct, and hence in any pairing the two normalized coefficients in a pair have unit difference modulo \(q\). Use one continuous angle for the exact row and one uniform \(v\bmod q\) for the modular row. By the four-group Hölder inequality the count is at most \(I\), where each pair supplies the same integral
\[
  I=\frac1q\sum_{v\bmod q}\int_0^1|F(\theta)|^4|F(\theta+v/q)|^4d\theta
    =\sum_{D\equiv0\bmod q} C_4(D)^2,
 \qquad C_4(D)=\#\{f(x_1)+f(x_2)-f(x_3)-f(x_4)=D\}.
\]
Indeed translate the common continuous angle for the first member and permute \(v\) by the unit difference; each group contributes \(I^{1/4}\). A fixed exact \(D\) has \(C_4(D)\ll M^{o(1)}n^2\) by fixing one letter of each sign and applying the exact binary divisor bound; zero residual pairs contribute \(O_f(n^2)\), including the double diagonal. Also \(\sum_{q|D}C_4(D)\ll_f n^3\), by fixing three roots and recovering the fourth modulo \(q\) by Hensel and the box height. Thus \(I\ll M^{o(1)}n^5\). The bad \(p\)-classes from the first paragraph have already been paid as octets, so all uses of this last modular count can first restrict to good letters. In particular \(p^{o(1)}\) total rows and right sides still cost \(p^{5+o(1)}\) at critical height, even if a counted record selects its row and right side after the full octet is known. A height-\(p^\eta\) family of all homogeneous rows costs at most \(p^{5+8\eta+o(1)}\). The receiver gives no reason for an excess tuple to possess an additional relation.

In fact the alias construction can preserve its ordinary bound and high dispersed angles while making **almost every modular proper octet** have no secondary independent short homogeneous relation, even for a coefficient bound \(p^\eta\) with \(\eta>0\) sufficiently small (depending on fixed \(\kappa\)). Define relation rank by this wider box and rerun the probability count in §4; the Fourier box is contained in it. All rank-\(k\) row costs now have an overhead \(p^{8k\eta+o(1)}\), and minors remain units for sufficiently small \(\eta\). Rank at least three is still power-small relative to the lower bound in §2. For rank two, the pivot forms cover six free slots. If both widths are at most three, both are exactly three with disjoint supports. The two separate four-root congruences cost \(p^{10+o(1)}\) and the mark probability is \(p^{-6+o(1)}\). If one pivot has width \(w\ge4\), apply Fourier to its \(w+1\) variables and fix the \(6-w\) other free slots. The zero, large, and possible \(\ell\)-only conductors respectively cost, **after** the mark probability,
\[
  p^{8-\kappa+o(1)},\qquad p^{6.5-w/2+o(1)},\qquad
  p^{5-(\kappa-3)(w+1)/2+o(1)} .
\]
For the last term use \(p^{2(w+1)-3}\ell^{-(w+1)/2}\) before spending the other free roots and mark probability. Omit that term in the prime-power cases. Each exponent, before the \(16\eta\) row overhead, is at least \(1/2\) below \(9-\kappa\). Markov and positive coverage allow the same set to have all the conclusions. This shows that a test for secondary short affine relations alone cannot recognize the surviving deep aliases. It does not assert that a genuine fifth-scale or super-fifth octet inventory has any extra relation.

A source-adaptive version applies when the repeated normalized coefficients are **on the target shore**. After the four source roots have been exposed, give that source any list of rows on the four target scores and right sides, possibly different for every source. A row with a repeated target coefficient but not all four equal can be reduced by subtracting a multiple of the known target total. It then omits two target slots; ask only that an available nonzero remaining coefficient be a unit. Fix the other remaining target root, recover the pivot by genuine Hensel, and use the true exact binary equation for the omitted slots. Thus it pays \(M^{o(1)}n\) target quadruples per source per row, with no enumeration of all coefficients across sources. In particular a subpower size source-adaptive menu of this type costs only fifth scale. The availability of such a menu is not implied.

For a pure cube \(f\), or one obtained from a pure cube by a fixed affine change of the raw and score coordinates, a polynomial-height source-adaptive row can have four distinct coefficients if it is given as an **exact integer** reading rather than only modulo \(q\). Given the exact total, solve for the first two scores in terms of the last pair. After fixing the third actual root, the first and fourth obey an exact binary cubic norm \(a x^3+b y^3=d\), where \(a,b\ne0\), and \(d\) is a nonconstant affine function of the third cube. The zero right side occurs for at most one third root and costs \(O(n)\); nonzero right sides cost \(M^{o(1)}\) by the factorization over a degree-at-most-three field (polynomial heights). The second score then determines its positive raw root. This gives the same fifth-scale source menu without repeated weights; it is **not** a lift of a residue reading at \(p^4\) to an integer reading.

[An additional exact regression](https://github.com/Su-long-ai/math/actions/runs/48994669587/job/150696954469) extracted twelve raw proper modular-only aliases in each of the two nonpure fixtures, required their ordinary score difference to be nonzero, and enumerated all \(5^8\) coefficient vectors in \([-2,2]^8\). All 24 tested octets had no second independent short affine row. The finite test does not measure the proportion in the asymptotic statement.
