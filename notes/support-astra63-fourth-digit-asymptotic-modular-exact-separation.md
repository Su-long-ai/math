# A genuine proper fourth-digit alias separates from the integer moment above height \(p^{207/80}\)

**Proved, pure cubes.** Let \(27/10\ge \beta>207/80\), \(p\equiv2\bmod3\) prime, \(U=\lfloor p^\beta\rfloor\), and \(q=p^4\). There is a set \(A\subset(U/2,U]\cap\mathbb Z\), \(|A|\asymp p\), all of whose actual roots occupy distinct nonzero residues modulo \(p\), such that
\[
 D_8^{\rm proper}(q)\gg p^5,\qquad T_8(A)\ll_{\beta,\epsilon}p^{5-\delta_\beta+\epsilon},
 \qquad \delta_\beta=3(\beta-207/80)>0.
\]
Here the cleanest statement uses \(\beta\le27/10\), so the stated upper is above diagonal scale. The same estimates below hold in the broader range \(2\le\beta\le4\), with the diagonal floor and with the exponents in (3) and the stronger five-read argument in §4. In particular the additional three-root version at the end gives diagonal-scale \(T_8\ll_\epsilon p^{4+\epsilon}\) for \(\beta\ge3\). This is an asymptotic, proper **modular** alias at physical height above the critical \(\beta=2\), not a near-critical counterexample and not a proof of any modular upper. It strengthens the [critical-height modular endpoint and finite true-vs-mod separation](support-astra63-fourth-digit-fifth-scale-physical-aliases.md).

## 1. Physical candidate supply, Haar diagonal removal, and independent selection

Put \(W=p^3\). Choose a uniform unit \(c\bmod q\) and an independent uniform offset \(b\bmod q\). Mark each original \(x\in(U/2,U]\) whose score \(c x^3+b\bmod q\) lies in the arc of \(W\) consecutive residues starting at zero. Every actual root is marked with probability \(p^{-1}\). For any two distinct raw roots of nonzero residues in this physical interval, \(x^3-y^3\) is not zero mod \(q\): the cube map on the units is bijective because \(\gcd(3,\varphi(q))=1\). Its true \(p\)-valuation \(j\) is in \(\{0,1,2,3\}\). Multiplication by the uniform unit \(c\) makes the difference uniform on that valuation layer. For \(j\le2\) there are \(O(W/p^j)\) permissible short differences among \(\asymp q/p^j\) options; at \(j=3\) no nonzero difference has circular distance \(<W\). Then the offset has probability at most \(W/q\) of realizing a compatible pair of marks. The joint mark probability is \(O(p^{-2})\) in every case.

A fixed nonzero raw residue contains \(\asymp U/p\) actual roots. Its marked count has mean \(\asymp U/p^2\) and second moment \(O((U/p^2)^2)\), including the diagonal because \(U\ge p^2-O(1)\). Paley–Zygmund and boundedness of the number of occupied fibres show that with absolute positive probability there are \(\gg p\) raw residue classes having at least \(c_0 U/p^2\) marks for a suitable absolute \(c_0>0\). On this event choose a fixed positive fraction number of eligible raw residues (arbitrarily, e.g. in their increasing order), then choose one marked actual root independently and uniformly per chosen residue. No roots are selected on the complementary event. Conditional on \(c,b\), if a prescribed physical proper octet uses distinct selected raw residue classes and all its roots are marked, the selection probability is \(\ll(U/p^2)^{-8}\); otherwise it is zero.

The rotated scores of every outcome on the positive-probability event all lie in the same short arc, and their four-sumset has cardinal at most \(4W\). Cauchy gives \(D_8(q)\gg p^5\). A prescribed repeated physical-root pair in any even eighth moment costs at most \(|A|T_6\), or \(|A|D_6\) in the modular case, by Fourier expansion and \(\|F\|_\infty,\|F(2\,\cdot)\|_\infty\le|A|\). Normalized Haar gives \(D_6\le D_8^{3/4}\) and likewise for the exact moments. The sum over the 28 possible repetitions is \(o(D_8(q))\). Conversely for the ordinary exact count \(T_8\le T_8^{\rm proper}+28|A|T_8^{3/4}\), hence
\[
             T_8\ll |A|^4+T_8^{\rm proper}. 
\]

## 2. Actual short phase constraints and early integer menus

Consider any one true **integer** proper octet with pairwise distinct raw residues mod \(p\). Write its scores as \(f_i=x_i^3\), fix the first two roots as true anchors (their signs need not agree), and let \(u=f_2-f_1\bmod q\), a unit. For any remaining root define \(t=(f_j-f_1)/u\bmod q\), also a unit. If its angular labels all hit the same arc then the least signed residues of \(r=c u\), \(s=t r\) and the analogous differences all have magnitude at most \(W\). For a fixed \(r\), the proportion of offsets realizing the hits is at most \(p^{-1}\). Here \(r\) itself ranges uniformly over units.

Let \(\gamma,\eta\) satisfy \(0<\gamma<\eta<1\). For a ratio \(t\) the two-dimensional lattice
\[
 L_t=\{(r,s)\in\mathbb Z^2:s\equiv tr\bmod q\}
\]
has determinant \(q\). If its Euclidean minimum is at least \(p^{1-\gamma}\), the three roots are called a good triple. The number of its points in a square of sidelength \(O(R)\) is \(O(1+R/\lambda_1+R^2/q)\): use lines parallel to a shortest primitive vector, whose adjacent lattice lines are spaced by \(q/\lambda_1\), and \(\lambda_1\ll\sqrt q\). Thus the probability that the three roots hit the arc is \(O(p^{-3+\gamma})\). If the triple is not good, \(t\) is a ratio of two actual integers of magnitudes \(O(p^{1-\gamma})\), the denominator a unit (a nonzero first coordinate of absolute size \(<p\)). Given the two anchors, the target ratio determines the actual third root uniquely because \(x\mapsto x^3\) is bijective on the units modulo \(q\) and \(U\le q\).

Fix a good triple, so one ratio \(t\) is now known. For a fourth-root ratio \(v\), write
\[
 L_{t,v}=\{(r,s,z)\in\mathbb Z^3:s\equiv tr,\ z\equiv vr\bmod q\},\qquad \det L_{t,v}=q^2 .
\]
If the box \([-W,W]^3\) has \(O(p^{1+\eta})\) lattice points with \(r\) a unit, call it a good fourth read. The four-root simultaneous hit probability is then \(O(p^{-4+\eta})\). Otherwise the number of possible \(v\), given the entire true triple, is
\[
                          O(p^{3-2\eta+\gamma}).                         \tag{1}
\]

To prove (1), the real span of all lattice points in the box has rank at most two. In rank three, three independent points in \(O(W)\) give a covering radius \(O(W)\) for the full lattice (their parallelepiped already covers by a sublattice). Disjoint Voronoi cells then bound the point count by \(O(W^3/q^2)=O(p)\). Likewise in rank two for the primitive in-plane lattice, independent points in the box show its covolume is \(O(W^2/p^{1+\eta})=O(p^{5-\eta})\). A basis cross product is divisible coordinate-wise by \(q\) because both basis vectors are congruent to their first coordinate times \((1,t,v)\) modulo \(q\). Dividing gives a nonzero normal \(d=(d_0,d_1,d_2)\) of height \(O(p^{1-\eta})\). There exists a point with unit first coordinate in the plane, so \(d_0+d_1 t+d_2 v=0\bmod q\). If \(d_2=0\), the nonzero vector \((d_1,-d_0)\) in the seed lattice contradicts its good minimum for all sufficiently large \(p\), since \(\eta>\gamma\). Thus \(d_2\) is a unit, and enumeration gives \(O(p^{3-3\eta})\) possibilities for \(v\). In rank one the primitive generator has height \(O(W/p^{1+\eta})=O(p^{2-\eta})\) and first coordinate a unit. Its projection onto the first two coordinates lies in \(L_t\); the square count just proved gives \(O(p^{1-\eta+\gamma})\) such projections. Reading its third coordinate then gives \(O(p^{3-2\eta+\gamma})\) ratios with unit denominator. This proves (1) on the actual integer chart, with no assumption of a unique integer lift of an arbitrary modular equation other than the named unit cube bijection on \([1,U]\).

## 3. Pay all genuine exact octets; keep the large proper modular mass

Apply the short reads to each true exact octet before choosing the angle. The elementary binary pure-cube divisor bound costs \(U^{o(1)}\) whenever two final true roots and their signed binary score are left. That score cannot be zero on a proper octet of positive roots, regardless of the remaining two signs. Split:
- If none of the six potential third reads for the fixed anchors is good, choose four of the remaining roots from menus \(O(p^{2-2\gamma})\); the last two are determined up to the true divisor bound. There are at most \(U^2p^{8-8\gamma+o(1)}\) such exact octets. Their angular hit probability is no more than \(O(p^{-2})\).
- Otherwise select one actual good triple. If no remaining fourth read is good relative to this triple, (1) allows three of the remaining roots to be chosen from menus \(O(p^{3-2\eta+\gamma})\), and the final two cost the same true divisor bound. There are at most \(U^3p^{9-6\eta+3\gamma+o(1)}\) such exact octets, and the good triple gives hit probability \(O(p^{-3+\gamma})\).
- For every other true octet there is a good fourth read, giving hit probability \(O(p^{-4+\eta})\). There are at most \(U^{5+o(1)}\) true octets in the entire physical box by the ordinary [Hua eighth moment (Wooley, equation (5.1) discussion)](https://www.math.purdue.edu/~twooley/publ/20140428pde.pdf#page=14).

Multiplying each by the conditional independent root-selection bound, the three unconditioned expected contributions are at most
\[
 p^{22-8\gamma}U^{-6}p^{o(1)},\qquad
 p^{22-6\eta+4\gamma}U^{-5}p^{o(1)},\qquad
 p^{12+\eta}U^{-3}p^{o(1)}.                                        \tag{3}
\]
Conditioning on the good positive-probability phase event from §1 changes only a constant, so some retained sample has the sum of these bounds for its proper exact moment and keeps the modular endpoint. With \(\gamma=37/208,\ \eta=41/52\), the three exponents in (3) all equal five at \(\beta=135/52\); increasing \(\beta\) decreases each at rate at least three. The following five-read refinement proves the stronger threshold advertised at the start.

One can also omit the fourth-read step completely: the bad-triple sum in (3) remains \(p^{22-8\gamma}U^{-6+o(1)}\), and the good-triple phase bound gives \(p^{13+\gamma}U^{-3+o(1)}\) for the other half. Taking \(\gamma=1-\beta/3\) for \(2\le\beta<3\) gives common exponent \(14-(10/3)\beta\); at \(\beta\ge3\) take \(\gamma\) arbitrarily small, yielding the true diagonal scale. None of these estimates reaches the strict critical height \(\beta=2\).


## 4. Five true hits improve the threshold to \(207/80\)

Keep the good triple of §2. Upgrade a good fourth ratio \(u\) to a strong fourth read by requiring additionally that \(L_{t,u}\) have no unit-first-coordinate vector of Euclidean norm \(<p^\alpha\), and no nonzero affine congruence
\[
             d_0+d_1t+d_2u=0\bmod q,\qquad \max |d_i|\le C_0p^{2-\omega}
\]
for a sufficiently large fixed \(C_0\). Here \(\omega>1+\gamma\), \(\alpha+\omega>2\), \(1<\omega<2\), and constants below use the parameter choices at the end. Failure of the short unit-vector test allows at most \(p^{2\alpha-1+\gamma+o(1)}\) candidates, by projecting its \(p^\alpha\) generator onto the good two-dimensional seed and then reading the final coordinate. Failure of the affine test allows \(p^{6-3\omega+o(1)}\) candidates, since \(d_2=0\) would violate the good seed's minimum (\(2-\omega<1-\gamma\)), and \(d_2\ne0\) of size \(o(p)\) is a unit. Thus failures of the strong four-read menu are priced using
\[
              k_4=\max(3-2\eta+\gamma,\ 2\alpha-1+\gamma,\ 6-3\omega).
\]
As in §3, absence of a strong fourth read contributes \(p^{13+\gamma+3k_4}U^{-5}p^{o(1)}\).

Given the strong fourth seed, test a fifth ratio \(v\) in its rank-four congruence lattice \(L_{t,u,v}\). If there are \(O(p^\omega)\) box points with unit first coordinate, the five-root hit probability is \(O(p^{-5+\omega})\). Else the full span of these short points has rank at most two: every \(j\)-fold wedge of vectors in the lattice is divisible coordinate-wise by \(q^{j-1}\) (all vectors are of the shape \(r(1,t,u,v)+qz\)), so the Voronoi volume count in ranks \(3,4\) is at most \(O(W^j/q^{j-1})=O(p)\). In rank two, projection of the plane to the first three coordinates either has rank 2 or rank 1. In rank 2, its basis wedge divided by \(q\) supplies a nonzero congruence normal of height \(O(p^{2-\omega})\) for the seed \((1,t,u)\) because one box point has unit first coordinate. In rank 1, the projected generator is a unit vector in the seed with norm at least \(p^\alpha\), while a primitive kernel basis vector on the last axis has length at least \(q\). Hence the planar covolume is at least \(qp^\alpha\), contradicting \(O(W^2/p^\omega)\). This leaves rank one, with primitive generator of height \(O(p^{3-\omega})\) and unit first coordinate. Its projection to the seed has rank at most one even when taking the span of **all** seed projections at this height, because any two seed lattice vectors have a wedge divisible by \(q\), whereas \(p^{2(3-\omega)}=o(q)\). The unit projection generator has norm at least \(p^\alpha\), so reading the projection and then the last coordinate gives at most \(O(p^{6-2\omega-\alpha})\) fifth ratios (with \(3-\omega-\alpha>0\) in the indicated choices).

If the strong fourth seed has no good fifth read, choose two more targets from this last menu and use the exact final two-root divisor bound. Pay the four-root mark probability \(O(p^{-4+\eta})\). If there is a good fifth read, pay the five-root mark probability and the complete ordinary Hua bound instead. The four cases (no good triple, no strong fourth read, some good fifth read, no good fifth read) have expected true proper exponents
\[
              22-8\gamma-6\beta,\quad
              13+\gamma+3k_4-5\beta,\quad
              11+\omega-3\beta,\quad
              24+\eta-4\omega-2\alpha-4\beta .
\]
Take \(\gamma=59/320,\ \eta=4/5,\ \alpha=6/5,\ \omega=141/80\). All four expressions equal five at \(\beta=207/80\), and each decreases at rate at least three above this value. The repeated-slot comparison and conditional positive-probability sampling in §1 complete the claimed true bound.
