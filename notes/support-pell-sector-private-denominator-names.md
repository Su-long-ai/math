# Five visible roots do not preprice the reduced denominators, even on a regular nonpure sector

**Unrestricted scalar eighth moment OPEN.** This is a genuine *local counterexample to a short-list/decoder implication* in the coefficient-uniform nonpure setting, not a counterexample to the global moment bound. It improves the [fixed-pure five-prefix fixtures](support-five-prefix-private-denominator-menu-obstruction.md) in one essential aspect: the octets below have neither a short raw pair nor a large pairwise critical gcd of the type removed in [the uniform least-height checkpoint](../checkpoints/original-uniform-general-cubic-critical-denominator-descent.md). They all lie in **one** outer monotone/curvature sector. The cubic varies with the Pell parameter. No actual global excess, assigned old lag prime, prescribed signed weight, or least-counterexample production is simulated.

## 1. An exact Pell parameter and the fixed true five roots

Take an unbounded sequence of positive integer pairs \(e,w\) with \(e^2-30w^2=4\), from \(2(11+2\sqrt{30})^j=e+w\sqrt{30}\), \(j\ge1\). Let \(U=\lfloor e^{1/4}\rfloor\) and put
\[
 \lambda=363e^2+3844,\qquad F(z)=z^3-\lambda z,\quad R=20e+31w,\quad S=20e-31w .
\]
Here \(S\) denotes a raw positive root, **not** the true score level \(t\) below. The Pell equality implies \(F(R)+F(S)=2F(22e)\), by expanding the two cubes and substituting \(30w^2=e^2-4\). For an integer \(v\), define
\[
 J(v)=372v^4-66ev^3-372v^2+33ev+62,\quad H(v)=62v-11e,\quad
 \begin{cases}
 a(v)=-J(v)-H(v),\\
 b(v)=-J(v)+H(v),\\
 c(v)=-2(H(v)(3v^2-2)-11e).
 \end{cases}
\]
Direct polynomial expansion in \(e,v\) gives the exact identity
\[
          F(a(v))-F(b(v))-F(c(v))=-F(22e).                    \tag{1}
\]
In particular this is not a modular identity or a deformation of the scalar after the roots are chosen.

Choose one \(x\in[10U,11U]\), fix the complete actual row \(E=(R,S;b(x),c(x))\) and the actual target head \(a(x)\), and let \(u\in[U,2U]\) vary. The actual target rows
\[
             E'_u=(b(u),c(u);a(x),a(u))
\]
all have the same nonzero score as \(E\), namely \(t=F(22e)-F(a(x))\). For sufficiently large \(U\) the physical roles below are precisely
\[
 (l_0,l_1,l_2,l_3)=(R,S,a(x),a(u)),\qquad
 (l_4,l_5,l_6,l_7)=(b(x),c(x),b(u),c(u)).
\]
In these boxes, \(a(v),b(v)\asymp ev^3\), \(c(v)\asymp ev^2\), and \(a(v)-b(v)=22e-124v\asymp e\). The old raw pair \(R,S\asymp e\) lies in the distinct asymptotic ratios \(20\pm31/\sqrt{30}\), both \(>11\). The positive critical point is \(\sqrt{\lambda/3}\sim11e\). Upper and lower parameter boxes and the cubic/quadratic size separation imply **all eight roots are distinct, all raw pair differences are \(\gg e\), and all distances above the positive critical point are \(\gg e\)**. Choose a palette containing all these values and pad in the same sector to \(n\asymp U^{7/2}\) distinct positive integers, with height \(M\asymp U^7\). The padding is possible since only \(O(U)\) roots are initially required, inside a raw interval of length \(\asymp U^7\). Thus both these lower scales are \(\gg n^{8/7}\), and all the estimates can use \(L=M^{o(1)}=U^{o(1)}\).

## 2. Sixteen full, genuinely private smooth cofactor packets

Use the **whole physical** \(K_{4,4}\) on \(\{0,1,2,3\}\times\{4,5,6,7\}\). The cofactor of an edge \((i,j)\) is
\[
                    Q_{ij}=l_i^2+l_i l_j+l_j^2-\lambda .
\]
Every such cofactor is \(\gg e^2 U^4\asymp U^{12}\): at least one endpoint is from the parameter boxes, of size \(\gg eU^2\), and all endpoints are positive. We keep a packet consisting of the full prime powers of its \(Q_{ij}\) outside the following forbidden primes: \(2,3\); the prime support of either endpoint's derivative; the actual own raw gap; and the prime support of **all 27 other physical score gaps**. In particular the resulting packets are pairwise coprime, each sees both of its actual derivative units, and no packet prime participates on a different physical score edge of the same octet. No squarefree assertion is needed.

Here are the nonzero resultant checks and the averaging that allow this very strong removal. Each fixed-edge \(Q\) is a nonconstant polynomial in \(x\) with fixed leading coefficient, and every moving-edge \(Q\) is a nonconstant polynomial in \(u\) with fixed leading coefficient. For a fixed-edge polynomial, compare with the other fixed score gaps, its own raw gap, and its own derivatives. For a moving-edge polynomial, compare with the moving score gaps, its own raw gap, and its own derivatives; exact fixed nonzero values are kept as integers. In each comparison the polynomial gcd over the corresponding generic parameter field is 1. As an exact certificate, take the Pell point \((e,w)=(22,4)\), and \(x=19\) in the moving checks. The exact rational polynomial gcds are all units, with the relevant degrees preserved: in a difference involving just one varying root the leading coefficient is fixed; the same-degree moving \(a,b\) pair has difference \(22e-124u\) and its cubic divided difference has fixed leading coefficient. The [regression](../experiments/check_pell_sector_private_denominator_names.py) verifies all 272 checks (including both endpoint derivatives). The Pell conic is irreducible, so nonzero specialization witnesses a nonzero function on the conic. Only finitely many Pell parameters can make any of the relevant resultant polynomials vanish identically in \(x\); for each remaining parameter there are only \(O(1)\) forbidden \(x\)'s. All resulting nonzero evaluated resultants have height \(U^{O(1)}\).

We use the following elementary log-loss principle twice, first in the actual \(x\) box and then the actual \(u\) box. For a bounded-degree integer polynomial \(P(v)\) of polynomial height and with fixed nonzero leading coefficient, where \(v\) runs in a box of length \(\asymp U\) and \(|P(v)|\le U^{O(1)}\), any fixed nonzero integer \(C\) of height \(U^{O(1)}\) satisfies
\[
 \mathbb E_v \sum_{p\mid C}v_p(P(v))\log p=o(\log U)              \tag{2}
\]
after discarding its bounded number of exact zero values. To see this, use the \(p\)-adic roots: for \(a>v_p(\operatorname{lc}P)\), a true \(p^a\)-zero lies in one of degree-many raw classes of pitch at least \(p^{\lceil(a-v_p(\operatorname{lc}P))/\deg P\rceil}\). At \(p>K\) for large fixed \(K\), the leading coefficient is unit, and summing the geometric bound with the box endpoint rounding incurs
\[
 O\!\left(\frac{\log |C|}{K^{1/\deg P}-1}
                 +\frac{\log^2 U}{U}\right).
\]
The finitely many \(p\le K\) contribute \(O_K(1)\) because the valuation of the leading coefficient is bounded independently of the other parameters. Let \(K\) grow after \(U\). Formula (2) removes the **whole valuation of each contaminated prime**, not just the radical.

Choose \(x\) so the fixed cofactors lose \(o(\log U)\) in aggregate (up to any chosen fixed tolerance) on fixed-to-fixed forbidden primes, and on all primes up to fixed \(K\); use their evaluated univariate resultants and (2), and omit the finite exceptional \(x\)'s. Then condition on that one true \(x\). For each moving cofactor, all potentially forbidden primes divide a fixed integer of height \(U^{O(1)}\) formed from actual fixed values and the nonzero evaluated \(u\)-resultants; use (2). For the fixed cofactors we have yet to remove primes also hitting some moving competitor. The remaining \(p>K\) have chance \(O(1/p+1/U)\) to be forbidden at a uniformly chosen \(u\) (one of bounded-degree moving polynomials, with fixed leading coefficient outside the fixed small-prime set). Weight by their full already-fixed valuations. The expectation of that additional log-loss is \(O((K^{-1}+U^{-1})\log U)\). This argument uses one global fixed \(x\); it never chooses \(x\) anew per moving row or per prime. Markov after summing the finitely many tests leaves \(\gg U\) actual \(u\)'s on which **all sixteen** packets simultaneously have size \(\gg U^{12-\epsilon}\), for every fixed \(\epsilon>0\). At every retained prime, the partial cofactor derivatives are indeed units by
\(F'(l_i)=Q_{ij}+(l_i-l_j)\partial_iQ_{ij}\) and the own raw nonalias. These packets greatly exceed \(2M\).

For one of the moving packets, (2) still pays all of any uniformly \(o(\log U)\)-prime *early* forbidden list depending on the fixed five roots only. Indeed the contribution per named prime is bounded by a degree-dependent absolute constant plus the \(O(\log U/U)\) rounding term, since \((\log p)/(p^{1/d}-1)\) is bounded for \(p\ge2\), and the finitely many leading-coefficient primes are harmless. This observation does **not** apply to a list allowed to see a different moving root, nor to the packets on the fixed-known edges.

## 3. The original pairwise critical-gcd screen is also passed

Here the exact critical polynomials of the uniform-height reduction are
\[
             r(z)=3z^2-\lambda,\qquad s(z)=3z^2-4\lambda,\qquad L_F(z)=r(z)s(z).
\]
For two different positions from the same moving triple, the coprimalities of \(r(a_i)\) with \(r(a_j)\) and with \(s(a_j)\) are generic over \(\mathbb Q(e)\) as polynomials in the parameter, and similarly for raw values; the same Pell specialization in the regression verifies them exactly (degree-preserving leading coefficients). Between a fixed Pell root \(R\) or \(S\) and a member of a parametrized triple, one side evaluates to a fixed nonzero integer of polynomial height, and the other has bounded degree and fixed leading coefficient. This is another instance of (2). Once the fixed \(x\) has been chosen, the same argument applies between any of its three roots and the three genuinely moving roots.

For \(R,S\) themselves, the relevant gcds are bounded by absolute constants for *every* Pell parameter. Indeed on the Pell conic, simultaneous \(r(R)=r(S)=0\) would give \(R=\pm S\), hence \(w=0\) or \(e=0\); direct substitution gives a nonzero rational derivative in both cases. Simultaneous \(r(R)=s(S)=0\) would give \(S=\pm2R\), hence \(w=-20e/93\) or \(w=-60e/31\). In either case the Pell equation prescribes \(e^2<0\), while \(r(R)=0\) prescribes a positive rational \(e^2\). Thus the simultaneous equations are inconsistent even over \(\mathbb C\); swapping \(R,S\) corresponds to sending \(w\) to \(-w\). The corresponding polynomial ideals contain 1 over \(\mathbb Q\) (also checked exactly), so after clearing denominators their two integer critical values share only divisors of a fixed constant. Their raw gcd is bounded as well, since it divides fixed multiples of \(\gcd(e,w)\) and \(e^2-30w^2=4\).

Include these finitely many tests in the **same** choice of \(x\) and the **same** Markov deletion in \(u\) of §2. This yields \(\gg U\) actual octets for which every ordered pair of distinct slots has \(\gcd(r(z),L_F(z'))\ll U^\epsilon\), and also all pairwise raw gcds are \(\ll U^\epsilon\), while retaining all sixteen large packets above. Each raw \(r(z),L_F(z)\) is nonzero in these boxes, by the asymptotic distances (the Pell roots have asymptotic ratios \(20\pm31/\sqrt{30}\), neither \(11\) nor \(22\)). Normalizing the nonconstant coefficient content is unnecessary since \(F\) is monic, and translating the start of the palette does not change the physical derivative or the corresponding critical resultant values.

## 4. The actual late labels for both recuts are numerous

For \(E'_u=(b(u),c(u);a(x),a(u))\) the private packet on \((a(x),b(u))\) divides the true reduced denominator \(v_h\), and the one on \((a(x),c(u))\) divides \(v_v\), in the crossed-gap/cofactor conventions of the [two-recut price](support-shared-recut-denominators-and-private-packets.md). Each opposite raw numerator factor has its own true score gap excluded by the packet. A named packet for either indicated chord, and the one fixed \(a(x)\), give \(L\) integral lifts for that moving root: the quadratic has unit derivative at its proper roots modulo the component prime powers and hence at most two classes per power, CRT, and the packet exceeds \(2M\). The moving function is strictly monotone on \([U,2U]\) (its leading shape on this box is \(+66e\,u^3\) or \(+66e\,u^2\)); it reads \(u\) uniquely. Each reduced denominator is of polynomial height and has \(L\) divisors, so the **actual reduced denominators** each independently take \(\gg U/L=n^{2/7-o(1)}\) different names even with these same five original roots supplied. This is not a statement merely about the number of formal choices of moduli.

[Exact regression](../experiments/check_pell_sector_private_denominator_names.py), independently executed with SymPy and integer arithmetic: 272 private/smooth resultant certificates, 22 raw/critical coprimality or Pell ideal tests, and full physical checks in three Pell boxes. At \(e=1184958825622,w=216342892836,U=1043,x=10431\), the fixed five-root prefix gives **1044 different literal denominators on each recut** in the finite search, with all nine packets \(>M\) on every one of those rows. The finite maximum critical pair gcd is \(22695968\); the analytic log-loss argument, rather than this finite number, gives arbitrary fixed power savings in the critical gcds on a positive proportion.

**Limits.** This still supplies only one planted true prefix per palette, not the weighted supercritical family needed for the answer. A different early prefix containing a moving root can be far more informative (this particular constructed family is one-parameter). The result allows the cubic to vary and does not refute the fixed-pure variant of a hypothetical stronger local lemma. Its verified content is that the all-root separation, sixteen large private CRT packets and pairwise critical regularity in the **coefficient-uniform** local hypotheses alone do not make the two reduced-denominator name sets subpower size.

## 5. Canonical labels after only four true roots

For the [canonical headless label](../checkpoints/original-canonical-four-chord-headless-packet-decoder.md), choose the perfect matching
\[
 (R,b(x)),\qquad(S,c(x)),\qquad(a(x),b(u)),\qquad(a(u),c(u)).
\]
The first two entire physical chords (four early roots) are independent of \(u\). All four true score gaps \(g_i\) are nonzero and all two-gap sums are nonzero for large \(U\). In particular \(g_1+g_2=t\ne0\); the only pairing with potentially canceling dominant size is \(g_1+g_3\), which by (1) is \(F(R)+F(c(x))-F(22e)-F(b(u))\asymp -e^3u^9\). For \(g_2+g_3\), the \(a(x)\)-score dominates; the complementary sums are their negatives. These are statements about the true integer scores, not residues.

The packets on the last two edges divide their literal canonical \(U_3,U_4\) because they exclude *all* other actual gaps. Given one of those canonical integers and the same fixed first two gaps, headless completion allows only \(L\) cofactors: the missing factor has prime support on the fixed early \(g_1g_2(g_1+g_2)\). Each such cofactor determines at most one \(u\) on the constructed box, even without citing the full headless decoder, since \(Q(a(x),b(u))\) and \(Q(a(u),c(u))\) are strictly increasing there. Thus both canonical integers independently take \(\gg U/L\) genuine values after only four fixed early roots.

If instead of padding to \(n\asymp U^{7/2}\) one uses just the required true roots (from both boxes and the fixed Pell pair), then \(n\asymp U\), \(M\asymp n^7\), still polynomial height. All packet and regularity gates remain valid, and the actual canonical menus after the fixed early four roots are individually \(n^{1-o(1)}\). This is nearly linear, **not** superlinear: it falsifies a uniform local power-saving below linear names on the whole polynomial-height class, but does not falsify the linear-size upper one might try to prove for the canonical names, and still supplies no global excess.
