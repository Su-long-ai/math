# A genuine fixed native score shift permits relative C01 rank, without an absolute-H tag

This is a conditional geometric successor to the [coherent-source scope audit](support-c01-fixed-H-coherent-switch-audit.md). It replaces the two absolute voltages by their **relative** difference once an actual native score shift is already kept in the operator. It is not a claim that the originally untagged fourth trace has that shift tag, nor that the critical locus is paid.

Let \(f(X)=X^3+\kappa X\) over a sufficiently large good prime field. Fix the common **native source** pair-score plane \(C\) and the actual native score shift \(\tau\), so that the target lies in the native fixed plane \(D=C+\tau\). The target's two binary pairs obey
\[
 f(A)+f(W)=D,\qquad f(V)+f(B)=D.                                 \tag{1}
\]
Thus its residue variety is \(\mathscr E_D\times\mathscr E_D\), where \(\mathscr E_D:f(X)+f(Y)=D\), of dimension two rather than the full conditional-record threefold.

Take two fixed genuine native source records \(r,r'\) in plane \(C\), with different ordered natural potentials and nonidentical full chord values. Let
\[
 R(d)=\frac{(A_d-A_r)(B_d-B_r)}{(A_d-A_{r'})(B_d-B_{r'})},
 \qquad J(d)=H(r,d)-H(r',d).
\]
Here \(H\) is the *native graph voltage* and \(A_d,B_d\) are the actual positive/negative pair derivative potentials, not the B09 quotient. Then the relative map \((J,R)\) has generic rank two on (1) when \(\mathscr E_D\) is smooth.

## 1. Relative pole and independent pair fibres

Choose a first physical source chord \((m,j)\) that differs between the records, otherwise use the second. Here \(m\) is midpoint, \(j\ne0\) gap. On the target divisor \(A-V=j\), write \(V=A-j\) and let \(A\) vary. Its field is generated over \(\bar k(A)\) by \(W,B\) with
\[
 f(W)=D-f(A),\qquad f(B)=D-f(A-j).                              \tag{2}
\]
Each is an irreducible cubic extension because the smooth plane cubic \(\mathscr E_D\) is absolutely irreducible. The branch supports of these two projections in the \(A\)-line are translates by \(j\). They are nonempty finite sets of bounded size: at infinity there are three unramified simple slopes, while Riemann–Hurwitz for the genus-one cubic projection of degree three gives nonzero ramification (total six) in the affine line. This cover is tame in characteristic \(>3\). A nonzero translate of a nonempty set of size at most six cannot fix it for prime characteristic \(>6\). Thus the two cubic extensions have different branch supports. If the second cubic in (2) became reducible over the first extension, it would have a root there; that root generates a cubic extension of the base, hence equal to the first and with the second branch support, impossible. Their compositum has degree 9. In particular the target divisor is irreducible and has all nine independent infinity slopes
\[
 W/A\to\rho,\quad B/(A-j)\to\sigma,\qquad\rho^3=\sigma^3=-1.
\]
At infinity this also follows directly by the simple-root Hensel expansions. The other target gap is not identically a constant on this divisor, since there are branches with \(\rho\ne\sigma\).

If the source first gaps \(j,j'\) differ, \(J\) has a simple pole on this divisor from only the first source. If the gap is shared but the midpoints differ, the difference of the exact residues, up to the nonzero common constant, is
\((m-u)^2(m+u)-(m'-u)^2(m'+u)\), not identically zero (its quadratic coefficient distinguishes the midpoints). The other-port denominator is generically nonzero there. Thus \(J\) has a genuine pole whenever that whole source chord differs. If it is identical use the second chord instead. Fully identical source records are an already separate case.

## 2. Native ratio on the pole divisor

The leading pair potentials on the nine branches are \(3(1+\rho^2)A^2\) and \(3(1+\sigma^2)A^2\), both nonzero (the constant derivative contribution from \(\kappa\) is irrelevant). Hence if \(R\) were constant on (2), comparison at infinity would make it \(1\), forcing an affine relation
\[
   c_1 A_d+c_2 B_d+c_0=0 .
\]
Independently vary \(\rho,\sigma\) in the leading coefficient. At fixed \(\sigma\), the three distinct \(\rho^2\) force \(c_1=0\); then \(c_2=c_0=0\). This contradicts distinct ordered source potentials. The pole valuation is therefore trivial on the transcendental residue of \(R\), while it has nonzero value on \(J\); their algebraic independence follows. Since all degrees are bounded, outside finitely many small characteristics this is also true differential rank two. Over the resulting rank-open subset, isolated Bézout gives bounded relative fibres.

This proof does **not** assert that every fixed \((J_*,R_*)\) avoids critical positive-dimensional components. It is a generic relative map theorem after the actual score-shift plane restriction. It is stronger than deriving “relative rank” by forgetting one of the separate absolute voltages in a three-dimensional target: the second actual score equation in (1) is indispensable.

## 3. Where the tag and cutoff can legally appear

A singular \(\mathscr E_D\) can occur for only a fixed finite list of \(D\)'s (sums of finite critical values of \(f\)); the points at infinity are already smooth. On the root-scale, globally raw- and score-clean one-prime carrier, for each such \(D\) there are \(O(n)\) possible actual binary pairs, and over all exact native \(h\) there are at most \(O(n^2)\) actual records in that plane. Each such record has at most \(D_0n^2\) possible partners at its own exact \(h\). Summing over the actual \(q\)-bank gives \(n^{5+o(1)}\); an independent already-existing prime mark attaches only subpower times on a nonzero transverse carry. Thus this finite plane exception can be removed on the original positive data.

If a real native operator already uses \(N_{\tau,c}\) and keeps \(\tau\) before its squared norm, its fixed-\(\tau\) matrix has orthogonal score-plane blocks \(C\to D=C+\tau\), so (1) is a genuine held coordinate at no additional Fourier cost. The relative voltage is then the one actually occurring after the additive voltage average. In contrast, for the untagged Schatten trace with an additive **score** Fourier phase \(e_q(\gamma(C_d-C_r))\), \(\gamma\) is a diagonal source/target gauge. Its four-edge product cancels with no per-edge frozen \(\tau\); this proof cannot use (1) in that trace by casually reintroducing the tag. Likewise this theorem concerns actual native record vertices and the actual \(w\); on the other orientation's coherent old graph the transported \(w\) is an endpoint gauge as shown in the scope audit.

To close even the already-\(\tau\)-tagged route one still needs to price the rank-critical target triples or prove uniform fibres there, preserve the old weights through the operator decomposition, and compare the resulting true norm to the original scalar lower. No unrestricted scalar closure is claimed.


## 4. A uniform nonidentity-ratio fibre, not just rank on an open set

There is a stronger part that needs no generic-target cut. Suppose \(q\equiv2\bmod3\), and the two original source plus pairs differ as ordered residues and the two source minus pairs differ as ordered residues, as is automatic for the physical fully private source pair. Then for any prescribed relative voltage and any **\(R_*\ne1\)** the entire live relative fibre on the fixed native score plane is zero-dimensional.

Indeed let a hypothetical curve project nonconstantly to the positive pair cubic \(\mathscr E_D\) (otherwise use the negative one). Projective normalization maps onto the whole cubic. Choose a pole with the non-field infinity slope \(\rho^3=-1,\rho\notin\mathbb F_q\), so \(A\) diverges and \(W/A\to\rho\). If the other pair also diverged there, both target potentials would diverge (the leading terms \(1+\rho^2,1+\sigma^2\) are nonzero), forcing \(R\to1\). Thus \(V,B\) are bounded. In this chart the actual graph difference expands as
\[
  H(r,d)-H(r',d)
  =-A^2\left[(y-y')+(v-v')/\rho\right]+o(A^2),
\]
where \((y,v),(y',v')\) are the source minus pairs. To check the coefficient, write the two bracket terms in the usual forward-chord convention: after their leading \(-1\) terms, the source-dependent coefficients are \((y-V)/A\) and \((v-B)/W\); the common active difference grows as \(-A^3\). Since \(\rho\notin\mathbb F_q\), the displayed coefficient cannot vanish unless the ordered minus pairs coincide, excluded. This contradicts a fixed relative voltage. If the positive projection is constant, choose the analogous non-field pole \(\sigma\) of the negative projection; the leading coefficient is then a nonzero multiple of \((x-x')+(u-u')/\sigma\) from the two source plus pairs. This proves the uniform claim by isolated Bézout.

The same argument covers \(R_*=1\) if **exactly one** of the two source potential differences is zero: the ratio equation then forces the opposite target potential to be a fixed constant, so one of the two pair projections is constant on a putative curve. When both source potential differences are nonzero, \(R_*=1\) is a genuine affine relation between both target potentials; a putative fibre can project nonconstantly to both cubics. That exceptional identity-ratio case is not the already-paid case where both source potentials are equal and is not ruled out here.


## 5. The identity-ratio branch on the native score plane

This section closes the remaining geometric ratio-one branch **on the same score-plane-tagged native operator**, up to a finite list of bounded-degree source pairs and a finite list of target planes. It is complementary to fixing target potentials rather than target **scores**.

For \(R=1\) and both source potential differences nonzero, the affine relation between target potentials can be written
\[
                   T_B=mT_A+b,\qquad m\ne0 ,
\]
over \(\mathbb F_q\). In this paragraph the true pair-potential coordinate is normalized by \(T_A=3(A^2+W^2)+2\kappa\), and similarly \(T_B\); it differs from a convention using \(3\) times the sum of squares by a fixed additive constant and has the same differences. For \(f(A)+f(W)=D\), set \(s=A+W\). Then
\[
      s^3-T_As+2D=0,\qquad
       (A-W)^2=(2T_A-3s^2-4\kappa)/3.                         \tag{5}
\]

### 5.1 Which affine maps can give a reducible fibre product?

There are two finite triples of branch values in the pair potential \(T\):
\[
 \mathcal S_1:\ T^3=27D^2,\qquad
 \mathcal S_2:\ (T-2\kappa)(T+4\kappa)^2=54D^2.                \tag{6}
\]
The first is the discriminant of the cubic in (5). For the second, the three roots of \(s^3+4\kappa s-4D=0\) are the finite pair-diagonal branch parameters and \(T=3s^2/2+2\kappa\) there. Equivalently the norm of \((2T-3s_i^2-4\kappa)/3\) over the three cubic roots \(s_i\) is a degree-three polynomial with exactly these zeros: its leading term at infinity is \(2T^3/27\), since two roots have \(s_i^2\sim T\) and the third has \(s_i\sim 2D/T\). Away from the finitely many singular plane scores and \(D=0\), each triple consists of distinct points. The additional possible overlap imposes
\[
 2(3u+4\kappa)^3-27u(u+4\kappa)^2=0,\qquad u=s^2,
\]
whose leading coefficient is \(27\); this gives only finitely many further \(D\), uniformly. Remove these finite planes at the same positive fifth-scale cost as in §3.

For the remaining planes, the cubic has \(S_3\) Galois group over \(\bar k(T)\) (it is the degree-three map \(s\mapsto s^2+2D/s\), with a nonsquare cubic discriminant). The full normal closure of the degree-six pair cover is a subgroup of the signed-permutation group \(\mathbb F_2^3\rtimes S_3\) surjecting onto \(S_3\). Its sign kernel is \(S_3\)-invariant. The invariant dual of any such kernel has dimension at most one: the permutation module is the direct sum of the trivial all-ones line and the simple even-sum two-dimensional module (the three nonzero even vectors are transitive). More directly, the possible invariant kernels are \(0\), the all-ones line, the even subspace, and the full module. The discriminant square-root gives the first quadratic subfield; the product of the three ordering square-roots gives the second, independent because their finite branch sets \(\mathcal S_1,\mathcal S_2\) are disjoint. Thus the only nontrivial quadratic subfields have finite branch sets \(\mathcal S_1,\mathcal S_2,\mathcal S_1\cup\mathcal S_2\).

A nontrivial common subextension of the two affine-related **Galois closures** would have a nontrivial solvable quotient of the signed-permutation group. Such a quotient has a nontrivial cyclic prime-order quotient, necessarily of order \(2\): a quotient of order \(3\) would kill the \(2\)-kernel and then factor through \(S_3\), which has no such quotient. Thus some quadratic subfield would coincide. Its finite branch set must match under the affine coordinate transformation. Since each of the three possible sets has at least three distinct finite points, there are only \(O(1)\) exceptional affine maps \((m,b)\) (choose images of any two distinct points from the matching sets). Off this explicit set of affine matches the two Galois closures are linearly disjoint, and hence their pair-cover fibre product on the line \(T_B=mT_A+b\) is irreducible.

### 5.2 On an irreducible line fibre product the relative voltage cannot be constant

At each infinity point of the pair-score cubic, \(T\) has pole order two. For each of the two cubic factors the three leading pair slopes are the three roots of \(-1\). On the normal completion of the irreducible product over the potential line, all pairs \((\rho,\sigma)\) of these slopes occur, and both local leading choices of \(V/A\) occur for each pair. This follows either from local Hensel branches or from the tensor product of the two tame quadratic completed fields over \(\bar k((1/T_A))\): both have ramification degree two and the tensor product splits into the two relative signs. For \(\rho=\sigma\) this gives \(V/A\to\lambda=\pm\sqrt m\).

Use a non-field \(\rho=\sigma\) (at a prime \(q\equiv2\bmod3\)). If \(m\ne1\), both signs have \(\lambda\ne1\) and \(\lambda^3\ne1\) (a nontrivial cube root's square would not lie in the original field). For the old forward source chords \((x,y),(u,v)\), the leading order-two coefficient of \(H(r,d)-H(r',d)\), up to nonzero factors, is
\[
    \Delta y-\lambda\Delta x+
          (\Delta v-\lambda\Delta u)/\rho .
\]
This follows by expanding the bracket \(1+(A-x)/(j-(A-V))+(W-u)/(k-(W-B))\) to its first source-dependent coefficient; the common active score has a cubic pole. If \(H(r,d)-H(r',d)\) were constant, both signs would make these coefficients zero. The sum and difference then give \(\Delta y+\Delta v/\rho=0,\Delta x+\Delta u/\rho=0\), so all differences are zero over the original field, excluded.

If \(m=1\), take \(\lambda=-1\), also nonparallel and with cubic active order. Its vanishing forces both source chord midpoints to agree with their primed midpoints over the original field. Put those midpoints \(M_1,M_2\) and their forward gaps \(j,k\), \(j',k'\). Since \(m=1\), the two source potential differences sum to zero, so \(j^2+k^2=j'^2+k'^2\). Because their native score plane is the same, equality of the sum of the two pair scores gives
\[
       M_1(j^2-j'^2)+M_2(k^2-k'^2)=0.
\]
If \(M_1\ne M_2\), the two gaps individually agree up to signs, so the two records have shared roots. If \(M_1=M_2=M_0\), the conditional zero sum of the two forward chord scores gives
\[
 (j+k)\left[3M_0^2+\kappa+(j^2-jk+k^2)/4\right]=0.
\]
The branch \(j=-k\) is already an internally repeated-root record. Otherwise the fixed \(j^2+k^2\) and this factor fix \(jk\) as well, so the two gaps are again the same up to common sign and interchange. The source pairs cannot be physically private. Thus a live relative fibre with \(R=1\) is zero-dimensional also in this case, outside the exceptional affine matches.

### 5.3 The exceptional source pairs have bounded row/column degree, not just an algebraic label

For a fixed source potential pair \((A_r,B_r)\), if the actual ratio-one line for another source \((A_{r'},B_{r'})\) coincides with one of the finite affine maps \(B=mA+b\), the \(A\)-quadratic products have the same unordered roots:
\[
  \{A_r,(B_r-b)/m\}=\{A_{r'},(B_{r'}-b)/m\}.
\]
Either both potentials are the same, or the ordered opposite source potentials are uniquely \(((B_r-b)/m,\ m A_r+b)\). On the actual fixed source score plane \(C\), any specified pair potential determines at most six ordered pair residues (the cubic for its ordinary sum, then the quadratic for the roots), hence both potentials together give at most 36 records. The equal-potential case itself is bounded by the same count there. On a true globally residue-clean support these bounds are physical, not averaged. Likewise if two native records at one fixed exact \(h\) and score plane \(C\) share one actual root, that root fixes its entire pair through the score injection, and the complementary true pair score is fixed by \(h\), giving only \(M^{o(1)}\) matching source records, even if the sharing is between opposite shores. This also pays the non-private source alternatives in the pole argument. Apply the same argument on both sides of the native graph.

Thus the block \(C\to D\), legitimately fixed by an existing \(\tau\)-tag, has a relative one-character/additive Schatten-fourth upper without introducing an absolute \(H\)-tag. Use generic bounded four-corner completion from the relative fibres, and pay rectangles incident to an exceptional source pair by its bounded degree times the unrestricted target weights. With actual separable square-root vertex amplitudes and \(b_*=\max b_r\), the result is
\[
 \mathbb E_{\xi,\chi}\|K_{\xi,\chi;C,D}\|_{S_4}^4
 \ll M^{o(1)}b_*
 \big[(\mu_C\mu_D)^{3/2}+\mu_C\mu_D^2+\mu_C^2\mu_D\big],
 \quad \mu_C=\sum_{r\text{ in plane }C}b_r .
\]
The symmetric weighted Loomis--Whitney bound handles the good rectangle relation, exactly as in C01's fixed-voltage theorem. For example for the deterministic tester \(\sqrt b\), summing its squared bilinear forms over authentic \(\tau\) tags by Minkowski and the ordinary convolution Young inequality gives the upper \(M^{o(1)}(b_*\mu_{\max})^{1/2}\mu_{\rm tot}^{3}\), where \(\mu_{\max}=\max_C\mu_C,\ \mu_{\rm tot}=\sum_C\mu_C\). This bound intentionally keeps the authentic \((\xi,\chi)\) averages and exact native record level throughout. It cannot be read as introducing either \(\xi\) or \(\tau\) into an untagged positive lower. The older positive-versus-signed placement question is still separate.


[Direct residue regression](../experiments/check_support_c01_relative_score_plane_fibres.js): twelve physically ordered roots per source-pair/target comparison, signed-residue private, two actual score planes and a real native cofactor ratio. It independently constructs and compares affine images of the two cubic branch polynomials and their product. In 113417 live comparisons (130 true source pairs, five prime fields, both pure and nonpure), including 1497 identity-ratio targets, the maximum observed relative-fibre sizes were seven overall and five on the identity branch. The theoretical proof above, not these small-grid maxima, supplies the constant and the treatment of exceptional affine maps.
