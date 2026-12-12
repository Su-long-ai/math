# Genuine transitive \(2\)-axis CRT cycles at critical low-fold size

**Conditional supplier; not an unrestricted moment bound.** Let \(M=n^{2+o(1)}\), \(f\in\mathbb Z[X]\) be a fixed cubic, \(X\subset[-M,M]\cap\mathbb Z\) have size \(n\), and \(S=f(X)\) have \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Write \(L=n^{o(1)}\) for changing factors. We use the [all-grid raw and score bounds](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md), not a random CRT model. After reflecting if necessary, keep a positive shell \([N,1.1N]\) of size \(n/L\) at a sufficiently large \(N\) depending on \(f\), where \(f\) is injective and the binary sum bound has no exceptional central level. This costs only a logarithm and does not change the original score host. Kernels below are still those of the original \(X\).

Fix \(0<\alpha<\beta\) with \(\kappa=\alpha+\beta\le1\). Use any coprime moduli \(A\asymp n^\alpha,\ B\asymp n^\beta\) and write \(D=AB\). One option is \(A=p^2,\ B=q^2\) at distinct primes. For every such pair trim a genuine subalphabet of size \(\ge n/L\), with at most \(Ln/D\) actual roots in a CRT residue cell. When \(\kappa=1\) one can instead retain a simple graph (one true root per cell). Then:

* There are \(\ge n^{6-3\kappa}/L\) ordered, genuine equal-score path pairs whose eight roots are all distinct. The two paths form one alternating eight-edge closed walk, and the specified raw \(A\)-matching and raw \(B\)-matching of the two shores compose to a single 4-cycle. The four \(B\)-column labels are all distinct; the two interior \(A\)-row labels may coincide.
* For \(\kappa<1\) there are also \(\ge n^{6-3\kappa}/L\) pairs of genuine rectangles with the same **nonzero** alternating integer score, and with eight different actual roots across the two rectangles. This is the other matching topology (two 2-cycles).

At \(\kappa=1\) the rectangle statement holds for almost all pairs in the prime banks. For the path supplier, across the coprime ordinary-modulus banks there are \(\ge n^{6-2\kappa}/L\) different ordered original octets; for prime-square banks the corresponding count is \(\ge n^{6-(5/2)\kappa}/L\). Both can be genuinely super-fifth in shallow banks. They do not guarantee that either topology carries a large share of the full near-sixth moment, or give a source-only secant-parameter menu.

## 1. Real sparse graphs and exact score kernel

Use raw residues modulo \(A\) for rows and modulo \(B\) for columns. The all-grid bound gives squared ordinary row occupancies \(\ll L n^2/A\) and squared column occupancies \(\ll L n^2/B\). Trim degrees above sufficiently large subpower multiples of \(n/A,n/B\), losing \(o(n/L_0)\) roots, where \(L_0\) pays the shell selection (take the degree threshold's subpower factor sufficiently large). The all-grid bound on raw gaps divisible by \(D\) gives total ordered distinct same-cell pairs \(\ll Ln^2/D\). A further trimming step keeps cell multiplicities \(\le \mu:=Ln/D\), with a sufficiently large subpower \(L\) and \(E\ge n/L\) genuine retained edges. If \(\kappa=1\), Cauchy alternatively allows keeping one actual root in each occupied cell with \(E\ge n/L\). Graph entries represent bundles of original roots, not substitute residues; each traversal independently chooses a real edge from the bundle.

Let \(Z=4S-4S\). Its full score range is \(O_f(M^3)\). Every translate of a residue class modulo \(D\) contains at most \(L n^{2-\kappa}\) elements of \(Z\), directly by the translated all-grid estimate with \(K\asymp\max(1,M/D)\). The same applies to path and rectangle score inventories lying in smaller signed folds. No exceptional-prime projection is needed here.

## 2. Two paths with the transitive matching

Consider genuine walks
\[
 r \ \xrightarrow{u}\ s\ \xrightarrow{v}\ r',
\]
each of four edges, with three distinct row positions \(r,s,r'\) and two distinct columns \(u,v\). Give the path the actual alternating score
\[
 d=f(x_{r,u})-f(x_{s,u})+f(x_{s,v})-f(x_{r',v}).
\]
For fixed ordered endpoints \(r,r'\), this is \(f(r)-f(r')\pmod A\) and \(0\pmod B\). Thus at most \(Ln^{2-\kappa}\) true scores occur per endpoint pair.

For the nonnegative multiplicity matrix \(C\), the count of unrestricted length-four walks is
\[
 {\bf1}^{\mathsf T}(CC^{\mathsf T})^2{\bf1}\ \ge\ E^4/(A B^2).
\]
This follows by Cauchy on the row endpoint degrees and again on column degrees. A repeated row position costs at most \(O(A^2 B^2\mu^4)\); repeated columns cost \(O(A^3B\mu^4)\). Both are power-smaller than \(n^{4-\alpha-2\beta}/L\). Hence there are at least \(n^{4-\alpha-2\beta}/L\) genuine paths. Cauchy over the at most \(A^2L n^{2-\kappa}\) endpoint-and-score bins gives \(\ge n^{6-3\kappa}/L\) ordered equal-score pairs.

To remove paths sharing a column, fix the actual first path and one of its columns used somewhere in the second. Choose the second middle row (at most \(A\) choices). Choose its two actual edges at the shared column in at most \(\mu^2\) ways. The other two unknown roots have a prescribed difference of actual scores, with at most \(L\) choices by the ordinary nonzero cubic difference divisor bound. A zero right side forces equal roots by injectivity and hence is impossible between distinct rows. There are at most \(A^3B^2\mu^4\) first paths altogether, so pairs sharing any column cost \(\ll L n^{6-2\alpha-4\beta}\), power-small by \(\beta-\alpha\). The surviving paths use four different columns with two different roots per column; all eight roots are distinct.

Follow one path and reverse the other. The four prescribed row matches and four column matches alternate around this very eight-edge walk. As bijections across its signed shores, their composition is one 4-cycle, even if the two middle row *labels* happen to agree. We have not proved that all four row labels can be made distinct; the straightforward shared-middle-row count costs \(L n^{6-3\kappa}\), not a power saving.

There are \(\gg n^\kappa\) coprime pairs of ordinary positive moduli in fixed-size dyads (the usual two-variable coprimality count by Möbius inversion applies also to these differently scaled dyads), or \(\gg n^{\kappa/2}/(\log n)^2\) pairs of prime squares. A fixed ordered tuple of eight distinct actual roots, together with the specified cycle order (only constantly many orders are possible), can occur for divisor-many moduli on either axis: every chosen modulus divides a prescribed nonzero actual raw difference. Summing and paying this multiplicity gives the two distinct-octet bounds above.

## 3. Two genuine rectangles, and the raw carry

The same graph gives \(\ge n^{4-2\kappa}/L\) actual nondegenerate ordered 4-cycles: \(\operatorname{tr}((CC^{\mathsf T})^2)\ge E^4/(A^2B^2)\) and the two repeated-vertex contributions are \(O((AB^2+A^2B)\mu^4)\). Their actual alternating scores all belong to \(Z\cap D\mathbb Z\). The global true zero-score ordered quartet count is \(\ll Ln^2\) by the binary sum divisor bound on the chosen tail. If \(\kappa<1\), zero-score rectangles are therefore power-small at each bank pair. At \(\kappa=1\), each proper zero-score quartet can enter the dyadic prime-square bank at only \(O(1)\) choices of prime for each axis (a genuine nonzero raw difference must be divisible by the prime), so they are power-small for almost all bank pairs. Cauchy over the at most \(L n^{2-\kappa}\) actual scores yields \(\ge n^{6-3\kappa}/L\) equal nonzero-score rectangle pairs. For a fixed score and a specified shared root, first choose its neighbour in the smaller degree direction, at most \(L n^{1-\beta}\) choices, then recover the remaining pair by the nonzero cubic difference divisor bound. This removes all shared-root pairs at cost \(\ll L n^{5-2\kappa-\beta}\), power-small.

The raw alternating sum of a rectangle is \(DJ\) for a genuine integer carry \(J\). Write it as the difference of two nonzero \(B\)-raw gaps. For each fixed \(J\), Cauchy bounds the number of such rectangles by
\[
 \sum_h m_{Bh}\,m_{B(h-AJ)}\ \ll L n^{2-\beta},
\]
where \(m_{Bh}\) omits the zero gap, with out-of-range indices extended by zero. This is the all-grid squared-gap bound. Thus a list of \(J_0\) fixed carry values, not adapted to each rectangle, retains at most \(LJ_0 n^{2-\beta}\) rectangles; typically \(|J|>n^{2-2\kappa+\beta-\eta}\) for any sufficiently small fixed \(\eta>0\).

For \(J=0\) and nonzero true \(d\) there is a stronger pointwise bound \(L\). Write the ordered corners as \(x,x+h,x+k,x+h+k\) with nonzero \(h=Au,\ k=Bv\). If \(a,b\) are the leading cubic and quadratic coefficients,
\[
 d/D=uv[3a(2x+h+k)+2b].
\]
The nonzero \(d/D\) gives only divisor-many signed \(u,v\); then it fixes \(x\) uniquely. For \(J\ne0\) the added quadratic in a genuine anchor prevents this simple divisor-only receiver (this carry identity was also pointed out by the analytic branch). Neither a zero-carry test nor an assumed small menu for arbitrary carries pays the compelled stock.

## 4. Two actual raw carries, including a moving quadratic carry

For \(0<\kappa<1\), the same transitive supplier can avoid a small menu for either raw carry. Fix the whole first true path and either the exact signed first moment or the exact signed quadratic reading \(x^2+\tau x\) of the second. Here \(\tau\) may be any polynomial-height rational (either sign) chosen after seeing the first path. On selecting the first edge of the second path there remain three actual, distinct roots \(x,y,z\) with signs \(+,-,+\) (or its overall negative). Their total cubic score is given. Each of these two kinds of raw reading now makes the three roots divisor-many:

* With their first moment \(c=x-y+z\) prescribed,
  \[
  f(x)-f(y)+f(z)-f(c)=-(x-c)(z-c)\bigl(3a(x+z)+2b\bigr).
  \]
  A nonzero difference is paid by choosing the signed divisors \(x-c,z-c\); a zero entails a repeated root since the last factor is nonzero on the chosen tail.
* For the quadratic reading translate the variables by \(\delta=\tau/2\) and scale them by a positive integer \(B_1\) clearing \(\delta\). Use the integer polynomial \(B_1^3 f(t/B_1-\delta)\). Write \(x,y,z\) for these integer variables, and \(a,b,c,e\) for the resulting polynomial's coefficients; the leading coefficient \(a\) is unchanged. Put \(C=x^2-y^2+z^2,\ W=x-y+z,\ d=f(x)-f(y)+f(z)\), with \(f\) here denoting the scaled polynomial. Eliminating \(x-z\) gives
  \[
   3a(C-W^2)y=2(d-bC-e)+aW^3-(3aC+2c)W .
  \]
  With \(A_0=2(d-bC-e)\), \(B_0=2(aC+c)\), this implies \(C-W^2\mid A_0-B_0 W\) when \(W^2\ne C\), hence \(C-W^2\mid A_0^2-B_0^2 C\). The case \(W^2=C\) is never proper: from the quadratic relation, \((x-z)^2=(y-W)^2\) and \(\{x,z\}=\{y,W\}\). A nonzero resultant now gives divisor-many choices of \(W\), then \(y\) and the unordered pair \(x,z\) are determined up to bounded multiplicity.

  In the zero-resultant case with \(B_0\ne0\), put \(w=A_0/B_0\); then \(C=w^2\), \(w\) is integral, and \(d=f(w)\). For a proper word \(W\ne\pm w\). Cancel \(W-w\) in the displayed equation:
  \[
       -3a(W+w)y=a(W-w)(W+2w)-2c .
  \]
  It follows that \(W+w\mid 2(a w^2+c)=B_0\ne0\), so again divisor-many \(W\) suffice. If \(B_0=0\), the zero resultant forces \(A_0=0\); the same equation before cancellation gives \(y=-W/3\), so \((x-z)^2=2C-2W^2/9\), hence \(C\ge0,\ |W|\le3\sqrt C\). Since \(C=-c/a\) and \(c/B_1^2=3a\delta^2-2b_{\rm orig}\delta+c_{\rm orig}\), this is possible only with \(\delta=O_f(1)\) and \(\sqrt C/B_1=O_f(1)\). Also \(W=x-y+z\) belongs to the actual lattice coset \(B_1\mathbb Z+B_1\delta\), not to every nearby integer. Hence there are \(O_f(1)\) candidate \(W\) even for large \(B_1\). This exceptional-case argument does not need the input to lie in a narrow shell or have any prescribed sign.

The chosen first edge of the second path has at most \(Ln/A\) possibilities. Multiplication by the first-path count \(Ln^{4-\alpha-2\beta}\) shows that a menu of \(J_0\) prescribed true readings costs at most \(L J_0 n^{5-2\kappa}\). The menu may depend on **the complete first true path**. In particular one may forbid \(J_0\le n^{1-\kappa-\eta}\) readings for each first path and still retain the full \(n^{6-3\kappa-o(1)}\) supply. Across exact score-matched paths, the signed full first- and second-moment differences \(\Delta_1,\Delta_2\) are actual multiples of \(D\), by the two permutations of residues. Consequently one can simultaneously require \(|\Delta_1|,|\Delta_2|>n^{1-\eta}\) at a power-small loss. The same holds for an individual, already chosen mixed reading \(\Delta_2+\tau\Delta_1\), with the fixed-denominator convention. This is not a lower bound on the carries for every \(\tau\) at once.

## 5. A prescribed family of genuine physical translations

Keep \(0<\kappa<1/2\). Enlarge \(Z\) by any fixed number of signed score folds. For each fixed pair of CRT moduli, another prime \(u\asymp n^{3/2}\) can be chosen so that there are at most \(L n^{1/2-\kappa}\) **nonzero** \(z\in Z\cap Du\mathbb Z\). Indeed \(|Z\cap D\mathbb Z|\le L n^{2-\kappa}\), and each actual nonzero \(z\) forbids only divisor-many primes in the dyad. This choice is before either path. Use the same shifts \(h_j=ju\) for \(0\le j\le J=\lfloor n^{1/2-\epsilon_0}\rfloor\), with \(\epsilon_0>0\) fixed. The physically translated signed score for an actual original matched path pair is \(z_j=\Delta f(\cdot+h_j)\), so \(z_0=0\) and
\[
 z_j-z_k=(j-k)u\,[3a\Delta_2+(3a(j+k)u+2b)\Delta_1].
\]
It is a true integer divisible by \(Du\). There are \(O(J)\) possibilities of \(j+k\). For each such sum and each fixed nonzero alias \(z\in Z\cap Du\mathbb Z\), the nonzero \(j-k\) divides \(z/(Du)\), giving only divisor-many possible actual quadratic readings in §4; zero contributes one more reading. If \(j+k>0\), the resulting coefficient \((j+k)u+2b/(3a)\) is positive for large \(n\). The total cost of deleting any pairwise alias is therefore
\[
  L J n^{1/2-\kappa} n^{5-2\kappa}
   \le L n^{6-3\kappa-\epsilon_0}.
\]
The remaining transitive true octets have \(z_j-z_k\notin Z\) for all unequal \(j,k\). Thus the characters \(e(vz_j)\) are pairwise orthogonal under any fixed original bounded-fold Fourier weight in \(v\); for example under a normalized old joint-high weight \(|F(v)|^4|F(v+\xi)|^4/H(\xi)\) with \(H(\xi)>0\). By enlarging the fixed folds used for \(Z\), the same statement holds for the corresponding translates of a fixed old score-character span. This evaluates \(f\) at actual translated integers, does **not** assert the translated points belong to \(X\), and says nothing about making the central original \(h=0\) contribution disappear.

## 6. A shallower transitive supplier without the low-fold hypothesis

This section uses only the ordinary eighth moment or the specified real joint moment. Take \(X\subset[1,M]\), \(M\le n^{O(1)}\), \(n=|X|\), and write
\[
 F(v)=\sum_{x\in X}e(v f(x)),\qquad
 T_8=\int |F|^8,\qquad H(\xi)=\int |F(v)|^4|F(v+\xi)|^4
\]
for an actual real \(\xi\). For ordinary coprime moduli \(A,B\), \(D=AB\), use the complex matrix \(U(v)\) with entry in CRT cell \((r,c)\) equal to the sum of \(e(v f(x))\) over **all actual roots** in the cell. No low-fold model or degree cap is assumed. Since \(F(v)={\bf1}_A^*U(v){\bf1}_B\), pointwise
\[
 \operatorname{tr}\big((U(v)U(v)^*)^4\big)
   \ \ge\ \|U(v)\|_{\rm op}^8\ \ge\ |F(v)|^8/D^4 .
\]
Expanding the trace and integrating counts true score-equal octets supported along one actual alternating eight-edge CRT walk. Its specified row and column bijections compose to a 4-cycle in the slot labels, whether or not the residue labels repeat. If \(T_8\ge n^{5+\delta}\), a fixed pair gives at least \(n^{5+\delta-4\kappa}/L\) marked records before removing repetitions.

There are at most \(Ln^5\) actual repeated-root octets globally. An opposite-shore repetition reduces to \(nT_6\), with \(T_6\le n^2 T_4\ll Ln^4\). A same-shore repetition fixes five actual roots and leaves a binary cubic sum, paid by the divisor bound. For the potentially exceptional central binary level, fix four actual roots, solve one of the previously fixed roots by the cubic equation for that level, then pay at most \(n\) choices for the exceptional pair. For a repeated marked record with at least one nonzero actual raw gap in each axis matching, each modulus divides such a gap, so there are only divisor-many bank choices. If all four actual gaps on an axis are zero, at most four true roots are free and even carrying all the bank choices costs \(\ll Ln^{4+\kappa}\). Removing repetitions and paying divisor multiplicity for the proper records yields \(\ge n^{5+\delta-3\kappa}/L\) distinct ordered original octets over the ordinary-modulus banks. Thus \(\kappa<\delta/3\) gives super-fifth supply. This does **not** ensure distinct residue labels at either prime.

### A same-real-displacement version with two affine row joins

Put \(P(v)=(U(v)U(v)^*)^2\), a PSD \(A\)-by-\(A\) matrix. For \(s,t\bmod A\), let \(W_{s,t}\) be the cyclic shift of row labels by \(s\) followed by multiplication of row \(r\) by \(e(tr/A)\). Their conjugations satisfy
\[
    \mathbb E_{s,t}W_{s,t}P(v+\xi)W_{s,t}^*
         =(\operatorname{tr}P(v+\xi)/A)I.
\]
Averaging over \(t\) removes off-diagonal entries and averaging over \(s\) makes the diagonal uniform. For every \(s,t\), the genuine real integrand \(\operatorname{tr}(P(v)W_{s,t}P(v+\xi)W_{s,t}^*)\) is nonnegative by product positivity of PSD matrices. Thus some fixed \(s,t\) for each bank pair satisfy
\[
    \int \operatorname{tr}(P(v)W_{s,t}P(v+\xi)W_{s,t}^*)\,dv
             \ \ge\ H(\xi)/(A D^4).
\]
Its expansion consists of two four-edge paths joined in one marked eight-edge walk. The four raw \(B\) matches and the **two interior** raw \(A\) matches are exact. The two endpoint \(A\) joins instead have known affine residue offsets \(s,-s\). Integration fixes the original actual total score difference to zero; the phase is the original \(e(\xi d_{\rm second})\) on the second path's true alternating score, with an additional known character of the endpoints' row difference (arising from \(t\)). One can fix a row difference from its \(A\) possibilities to remove the varying character, at an additional factor \(A\) in the absolute sum bound if desired.

The same repetition deletion works: if both exact interior \(A\)-matched gaps are actually zero, they cancel two opposite-sign actual pairs, giving at most \(n^2 T_4\ll Ln^4\) ordered records. If all four actual \(B\) gaps are zero there are at most \(n^4\) records. Otherwise a nonzero gap on each of these **exact** matchings pays the bank multiplicity; no divisor claim is made for an affine endpoint join. It follows that \(H(\xi)\ge n^{5+\delta}\) and \(3\kappa+\alpha<\delta\) give super-fifth distinct proper original stock. More precisely the bank-weighted signed integral is large after paying the repeated-root terms, and its absolute size divided by the divisor multiplicity is a lower bound on the number of distinct marked proper octets. It is not a claim that erasing all bank multiplicities and row characters leaves the same signed sum.

These shallow exact or affine congruence topologies are not a source-only integer receiver at resolution \(q\asymp n\); they permit repeated residue labels and many physical lifts.


### A full factor of \(D\) from the score Fourier frame

For **distinct ordinary primes** \(A=p,B=q\) not dividing the cubic leading coefficient, the preceding estimates improve to
\[
 \int\operatorname{tr}((UU^*)^4)\ \gg\ T_8/D^3,\qquad
 \int\operatorname{tr}(P(v)W P(v+\xi)W^*)\,dv\ \gg\ H(\xi)/D^3
 \tag{15}
\]
with an appropriate fixed monomial \(W\) in the second statement. The endpoint rule of this new \(W\) is described below; it is not in general an affine shift of the *raw* residues. Neither bound uses the critical low-fold hypothesis. They remain true if the actual raw set was trimmed separately in each bank.

Here is the exact finite-dimensional argument. Label each actual row \(r\bmod p\) by the **pair** \((f(r)\bmod p,j_r)\), where \(j_r\in\{0,1,2\}\) distinguishes the at most three raw preimages of a given score residue. Label the columns similarly over \(q\). Add zero rows and columns to fill these spaces, rather than merging different raw residues. For each \(a\bmod p\), let \(\phi_a\) be the unit row vector whose entries are \(e_p(-as)/\sqrt{3p}\), where \(s\) is the score label, and let \(\psi_b\) similarly have entries \(e_q(bt)/\sqrt{3q}\). Each family is orthonormal. Then on the original true roots
\[
     \phi_a^*U(v)\psi_b
            =(3\sqrt D)^{-1}F(v+a/p+b/q).                         \tag{16}
\]
In particular all \(D\) distinct shifts of the true scalar angle appear. If \(V\) is the matrix of these entries, \(\sum_{a,b}|V_{ab}|^8\le\operatorname{tr}((VV^*)^4)\le\operatorname{tr}((UU^*)^4)\): the first follows by applying the row square-sum bound and then convexity on the diagonal of \(VV^*\); the second is compression by isometries in Schatten norm. Integrating (16) gives the first (15), since the normalized integrals of all shifted factors are \(T_8\).

For the mixed estimate, put \(U'=U(v+\xi)\), \(P'=(U'U'^*)^2\). Bessel over the orthonormal column tests and convexity give, separately at each \(a\),
\[
 \sum_b |\phi_a^*U\psi_b|^4\,|\phi_a^*U'\psi_b|^4
 \le \|U^*\phi_a\|^4\,\|U'^*\phi_a\|^4
 \le (\phi_a^*P\phi_a)(\phi_a^*P'\phi_a).
\]
Let \(W\) range over a cyclic shift of the row **score** label \(s\) by a uniform \(d\bmod p\) and the nine Weyl monomials on its three preimage colors. Its conjugation average first removes off-diagonal score Fourier blocks and then depolarizes each color block. Consequently the average trace in (15), pointwise at the two original angles, is
\[
           \tfrac13\sum_a\operatorname{tr}(P_{aa})
                             \operatorname{tr}(P'_{aa}),
\]
which is at least a third of the sum of the rank-one tests above. The summands of the unaveraged trace are pointwise nonnegative **as a whole**, by product positivity for PSD matrices. Integrating (16) simultaneously at \(v\) and \(v+\xi\), and choosing the best fixed \(W\), proves (15).

The expansion still has four exact original raw \(q\) joins and two exact interior raw \(p\) joins. The two endpoint \(p\) joins use the selected monomial permutation on \((s,j_r)\) and its inverse, with corresponding score offsets \(d,-d\) and bounded-order color characters. Empty padded rows never add records. Thus from one side of either endpoint the other actual raw row, if present, is known; it need not equal the first raw row. The real factor \(e(\xi d_{\rm second})\) remains on the original integer path score. We neither replace \(\xi\) with a nearby rational nor delete the color characters from the signed bound.

With \(p=n^{\alpha+o(1)},q=n^{\beta+o(1)}\) in independent prime dyads, put \(\kappa=\alpha+\beta\). The bank has \(n^{\kappa-o(1)}\) pairs. In both cases the same repeated-root and exact-gap multiplicity arguments above apply. Thus \(T_8\ge n^{5+\delta}\), or \(H(\xi)\ge n^{5+\delta}\), gives at least \(n^{5+\delta-2\kappa-o(1)}\) distinct proper original records for \(\kappa<\delta/2\). In the mixed case the assertion on weights is the original bank-signed integral after paying bad records, not the same sign after suppressing repeated bank labels.

### Near \(\kappa=1/2\): regular actual CRT labels without low folds

Write \(B_0\) for \(T_8\) in the exact case and \(H(\xi)\) in the mixed case. Suppose \(B_0\ge n^{6-\lambda}\), \(0\le\lambda<1\), choose \(0<\alpha<\beta\), and require
\[
 \kappa<(1-\lambda)/2,\qquad
 \alpha>\lambda+5\tau,\qquad \beta-\alpha>\lambda+5\tau ,
 \tag{17}
\]
where \(\tau>\lambda/6\) is sufficient in the scalar case and \(\tau>\lambda/3\) in the mixed case. Quantities are fixed with strict margins. This allows \(\kappa\) arbitrarily close to \(1/2\) when \(\lambda\) is sufficiently small. The proper records from (15) can then be taken with four distinct original \(q\)-columns and at least three distinct *target-side* \(p\)-rows.

First, for almost every prime pair, directly averaging genuine nonzero raw differences gives
\(\sum_{r\bmod d}|X_r|^2\le L n^2/d\) simultaneously for \(d=p,q,D\), with \(L=n^{o(1)}\). The diagonal is harmless, and each nonzero polynomial-height difference is in only divisor-many banks. Trimming original roots in classes exceeding \(L n^{1+\tau}/d\) removes at most \(n^{1-\tau+o(1)}\) roots. If \(G\) is the remaining character sum, the elementary fourth moment gives \(\|F-G\|_8\le L|X\setminus X_{\rm good}|^{3/4}\). The \(L^8\) triangle inequality preserves \(T_8\) if \(6\tau>\lambda\). In the mixed case use
\[
 \|F(v)F(v+\xi)-G(v)G(v+\xi)\|_4
      \ll L n^{3/2-3\tau/4}=o(H(\xi)^{1/4}).
\]
Only actual surviving roots are used in \(U\). Their \(p\)-row, \(q\)-column and \(D\)-cell caps are respectively \(d_A=L n^{1+\tau}/A\), \(d_B=L n^{1+\tau}/B\), and \(\mu=L n^{1+\tau}/D\). We may omit the bounded initial set outside the monotone tail of the fixed cubic too.

Order the eight edges cyclically \(x_1,y_1,\ldots,x_4,y_4\), with positive \(x_i\), negative \(y_i\), and exact \(q\) match between \(x_i,y_i\). Prescribing a \(p\)-row in the prefix includes applying the selected endpoint permutation or its inverse where present. Fixing any six true roots and leaving an opposite-sign pair on a proper octet costs \(L\) completions by the binary cubic divisor bound, because the score difference there is nonzero. For a repeated \(q\)-label, choose a cyclic order so two visits to it lie among the three \(q\)-joins seen in the consecutive six-edge prefix. Then at least one of the two post-initial choices of \(x_i\) has both residues prescribed instead of just its \(p\)-row. Counting the other prefix roots gives at most
\[
       L n d_B^3 d_A\mu
                 \le L n^{6+5\tau}/(A^2B^4)
\]
bad proper records per bank. For at most two distinct actual target \(p\)-rows, \(x_1\) already reveals the \(p\)-row of \(y_4\) through its prescribed join. Reading the \(p\)-labels of \(y_1,y_2,y_3\) in order, at least twice the row must be one previously seen. Those two \(q\)-column choices can be charged at \(\mu\), giving
\[
       L n d_A^2 d_B\mu^2
                 \le L n^{6+5\tau}/(A^4B^3).
\]
We do not count the transformed endpoint labels as true raw coincidences. Both costs are power-smaller than \(B_0/D^3\) by (17), also when bounding the absolute deletion from the mixed signed sum. Global repeated-root removal as above now yields at least \(n^{6-\lambda-2\kappa-o(1)}\) distinct proper original records with these actual regularities. At critical height and \(\kappa>1/3\) this is compatible with the degree-six determinant below: discard at most one target slot to get three distinct residues at both primes, and the first target has at most \(\mu\) genuine choices. This supplies regular cells, **not** the needed early affine line.

The finite [score Fourier regression](https://github.com/Su-long-ai/math/actions/runs/49030606253/job/150813423830) on source \(\texttt{3e1ef101}\) checked 334 genuine shifted scalar entries on three CRT grids and 153 score/color Weyl trace terms, including a nonpermutation cubic and a negative true lag. The proof above, rather than that finite check, is the source of the exponents.


### Both score axes can move while one genuine transitive cycle survives

The last two estimates can be sharpened if we allow **two exact and two shifted joins on each axis**. For every fixed real \(\xi\) the resulting signed mark supply is \(H(\xi)/D^2\) per bank, summed over the marks; the cross-bank distinct proper stock is at least \(n^{5+\delta-\kappa-o(1)}\) if \(H(\xi)\ge n^{5+\delta}\) and \(\kappa<\delta\). This uses no low-fold model. Taking \(\xi=0\) covers the ordinary moment, but the new topology at \(\xi=0\) is not an all-exact raw CRT matching.

Use the same padded score/preimage spaces and let \(E_b\) be the projection onto the **full three-color** \(b\)-th column score Fourier block (so \(\psi_b\in E_b\)). Put \(V=U(v+\xi)\). At any tested true \(a,b\), positivity and convexity give
\[
 \begin{split}
 |\phi_a^*U\psi_b|^4&\le\phi_a^*(U E_b U^*)^2\phi_a,\\
 |\phi_a^*V\psi_b|^4&\le\phi_a^*(VV^*)^2\phi_a.
 \end{split}
\]
The second estimate is uniform in \(b\); summing the first over \(b\) gives the exact PSD identity
\[
 \sum_b (U E_bU^*)^2
  = U[\textstyle\sum_b E_b(U^*U)E_b]U^*
  =\mathbb E_{s\bmod q} U S_s U^* U S_s^* U^* ,
\]
where \(S_s\) shifts the **column score** coordinate by \(s\) and preserves its preimage index. This is ordinary Fourier pinching on the full blocks, with no extra color contraction in the columns. For each \(s\), use the row score/color pinching from (15) on \(P_s=U S_s U^*U S_s^* U^*\) and \(P'=(VV^*)^2\). Thus the average of the nonnegative integrands \(\operatorname{tr}(P_s W P' W^*)\), now over both score shifts and the bounded row color monomials, is at least a fixed constant times the sum over \(a,b\) of the two tested fourth powers. Integrate (16) to get a lower \(cH(\xi)/D^3\) for this **average**.

Unlike replacing the average by one mark, **sum its \(pq\) terms** (and the boundedly many colors). The sum is at least \(cH(\xi)/D^2\), and an individual actual record has only a bounded multiplicity in the marks at each bank. Indeed its two \(p\)-shifted joins uniquely determine the one \(p\) score move and the preimage translation; its two \(q\)-shifted joins uniquely determine the one \(q\) score move. The unused row character has only three choices. Each term is one actual eight-edge alternating walk, not a product of unrelated four-cycles. With edges \(x_i,y_i\) in cyclic order for positive/negative score terms, the first path has its two \(q\) joins shifted by opposite score increments and the second path has two exact raw \(q\) joins. The two interior raw \(p\) joins are exact, and the two endpoint joins have opposite score/preimage displacements. Integration gives exactly the original actual total score equality, with the original phase \(e(\xi d_{\rm second})\) on the second-path score and a bounded-order row character. Real displacement, actual score sums, and original raw roots are unchanged.

Unless both exact joins of at least one axis have zero **integer** gap, divisor-many \(p,q\) can mark any fixed actual proper or repeated record. In the zero-gap case two opposite actual pairs cancel, so there are at most \(n^2T_4\ll Ln^4\) records per bank, also in absolute weighted count. The globally repeated-root stock with genuine exact gaps on both axes costs \(Ln^5\) over the whole bank. This is power-smaller than \(H(\xi)/D\) when \(\kappa<\delta\). In fact almost every bank pair retains \(\gg H(\xi)/D^2\) signed marked proper mass: the mean nonzero-gap repeat cost per bank is at most \(Ln^{5-\kappa}\), and \(Ln^4\) is individually smaller by power than the per-bank supply. Dividing by the divisor multiplicity gives the claimed count of distinct true octets, not a signed-strength claim after forgetting the marks.

The regular-label gate above also holds up to \(\kappa<1-\lambda\), instead of \((1-\lambda)/2\), on this new stock. Keep \(\alpha,\beta-\alpha>\lambda+5\tau\), choose the same \(\tau\) as before, and use the same raw pruning. The fixed-shift six-edge costs are unchanged: a prescribed target-side label forces the other raw residue in that join through the predetermined padded permutation (or the join is empty). Summing those costs over \(O(D)\) marks matches the factor \(D\) gained in the signed lower. In particular for small fixed \(\lambda\) we may take \(D=n^{1-O(\lambda)}\), with regular actual targets and narrow genuine lift lists. This already fits the local determinant geometry; it does **not** provide a true extra raw moment equation, a small early menu on a fixed proportion of the unmarked moment, or a fifth-scale scalar bound.

[Exact and numerical checks](https://github.com/Su-long-ai/math/actions/runs/49031094906/job/150815013781) on source \(\texttt{8f348f3c}\) verified 1,503 combined score/color terms and two exact proper simultaneous nonzero-shift records. For cubes with \(p=11,q=5\), the alternating actual roots are \((20,3,36,39,1,6,17,2)\), the score shifts are \(5,3\), and the signed second path has true score \(4690\). The nonpure fixture at \(p=5,q=7\) has alternating roots \((19,11,36,37,1,8,3,10)\), shifts \(1,4\), and second-path score \(-1218\).



### A fully exact raw rectangle on one side of the same real lag

There is a simpler shape with the same \(H(\xi)/D^2\) marked lower bound. It retains a genuine four-root rectangle with **all** its raw \(p,q\) joins exact, paired with an unrestricted second genuine four-root word, not a transitive eight-cycle. In particular the first path's true score \(d\) and both signed ordinary raw moments all belong to \(D\mathbb Z\); the latter was not true for the two-shift eight-cycle.

For any coprime raw moduli and **every** first angle,
\[
    |F(v)|^4
        =|\mathbf 1_A^* U(v)\mathbf 1_B|^4
        \le D^2\|U(v)\|_{\rm op}^4
        \le D^2\operatorname{tr}((U(v)U(v)^*)^2).
\]
Multiply by \(|F(v+\xi)|^4\) and integrate. The expansion is exactly the real signed sum
\[
               \sum_{d\in D\mathbb Z}
                  R_{\rm raw\ rectangle}(d)\,r_4(d)\,e(-\xi d)
                      \ \ge H(\xi)/D^2,
\]
where \(r_4(d)=r_4(-d)\) counts unrestricted original ordered alternating four-root words of score \(d\). There is **no permutation or preimage-color hypothesis** on this bound. One may optionally give the second four roots a score-shift coding by their unique \(p,q\) translations: the two score offsets on either axis are opposite because their actual total score is \(-d\in D\mathbb Z\), but no raw matching is claimed for that word. Its phase at \(\xi\) is exactly the original real one.

In ordinary prime banks the first rectangle's actual gaps pay divisor multiplicity whenever at least one true gap on each axis is nonzero. If an axis has its two exact integer gaps zero, its score is zero and it has at most \(n^2\) choices, followed by \(T_4\) second words. More generally *all* first-rectangle zero-score terms cost \(T_4^2\ll L n^4\) per bank, even if their roots were distinct. The previous absolute repeated-root subtraction therefore gives the same typical signed proper marked mass and cross-bank fifth-scale comparison for \(\kappa<\delta\), now with \(d\ne0\). This does not solve the real carry \(J=\Delta_1/D\) from §3, or give small multiplicity on every nonzero \(d\).

The [finite test](https://github.com/Su-long-ai/math/actions/runs/49031745101/job/150817107918) at \(\texttt{aacfa677}\) included an optional color-block version of the second score coding (167 trace terms). Its exact real-lag fixture for \(f=x^3,p=5,q=11\) pairs the fully raw rectangle \((1,12,2,46)\) with the alternating word \((45,3,52,51)\): actual score \(-99055\), raw moments \((-55,-2255)\), and second score shifts \(1,7\).

### An unconditional affine receiver in the two actual raw moments

Independently of CRT, fix any five of the eight true roots, with remaining signs \(+,-,+\) or their simultaneous negative. An arbitrary real affine line in the two **whole signed raw moments** \((\Delta_1,\Delta_2)\) may be chosen after these five roots. It admits at most \(L\) proper completions with a prescribed actual cubic score equation. A vertical line fixes the first raw moment and uses the first identity of §4; the exceptional reflected positive pair has fixed raw sum \(-2b_{\rm orig}/(3a_{\rm orig})\), hence at most \(O_f(1)\) possibilities for \(X\subset[1,M]\). A nonvertical line either meets just one possible integer raw-moment pair (use the unshifted quadratic receiver) or its slope and offset are rational of polynomial height because two distinct integer pairs on it have coordinates of polynomial height. It then reduces to the quadratic case of §4 with a possibly adaptive rational tilt. This yields the absolute bound \(L J n^5\) for a menu of \(J\) such affine lines chosen from the corresponding five roots. No supply of an early small line menu is claimed.


### An alternative receiver after seeing all four source roots, and no targets

The preceding \(Ln^5\) result freezes five roots of a **mixed** sign pattern; it does not imply source-only control. There is a weaker source-only bound using a degree-six curve. Fix the four source roots and one actual target root. A nonvertical affine line for the whole signed raw moments now gives
\[
        x^2+y^2+z^2=\alpha(x+y+z)+\beta,\qquad
        f(x)+f(y)+f(z)=d
\]
on the three remaining targets, with known \(\alpha,\beta,d\). If the line has at most one integer first-and-second-moment pair, we may instead use the vertical argument below; otherwise its coefficients are rational of polynomial height. In projective \(3\)-space, homogenizing these equations gives a complete-intersection curve of degrees \(2,3\) (the two leading forms at infinity have no common factor). Its six points at infinity are a single Galois orbit. To see this, at infinity \(x^2+y^2+z^2=x^3+y^3+z^3=0\) and \(W=x+y+z\ne0\) by the elementary symmetric identities. Put \(W=1\). Then the possible \(x=t\) are the roots of
\[
                     6t^3-6t^2+3t-1=0.
\]
This cubic has no rational root, and at a real embedding of \(\mathbb Q(t)\) the discriminant \((y-z)^2=-3t^2+2t-1\) is strictly negative. It is therefore not a square in \(\mathbb Q(t)\). Thus the six infinity points form one degree-six Galois orbit. Their gradients are independent: vanishing rank would force all nonzero entries among \(x,y,z\) to be equal, impossible by the sum of squares in characteristic zero.

Every projective curve component over \(\mathbb Q\) must meet this infinity plane, where all six points are smooth, so Galois transitivity rules out another such component. If the curve is not geometrically irreducible, its rational points lie on the finitely many intersections of conjugate components, bounded in terms of the degree. Otherwise [Pila's uniform affine integral-point bound, Theorem A](https://www.numdam.org/item/AST_1995__228__183_0.pdf#page=2) gives \(L M^{1/6}\) actual integral triples. If the three target residue classes are prescribed modulo a common \(D\), substitute them coordinate by coordinate: the affine curve still has degree six and the lift-coordinate box costs \(O(1+M/D)\), so the bound is \(L(1+M/D)^{1/6}\).

A vertical line fixes the true \(x+y+z\). Reflect one target about the cubic depression point, replacing \(y\) by \(-y-2b/(3a)\), so that its \(f\)-score changes sign up to a fixed constant. The signed first moment of the reflected triple is now known as well. The first identity in §4 gives \(L\) completions after clearing fixed denominators; the reflected-pair exceptional constant sum is bounded in the original positive domain.

Thus a menu of \(J\) real affine raw-moment lines selected by the four source roots alone admits \(\ll L J n^5 M^{1/6}\) original octets in general. In the shallow critical CRT stock the target residues are identified by the chosen pairings, so at most \(Ln/D\) actual roots can be the first target in its prescribed cell. This gives \(\ll L J n^{16/3-7\kappa/6}\) for each bank (only constantly many root-order assignments), below its compelled \(n^{6-3\kappa}/L\) stock whenever \(J\le n^{(4-11\kappa)/6-\eta}\) with \(\kappa<4/11\) and fixed small \(\eta>0\). Here the menu may use the source and the chosen CRT bank, but still no actual target. These bounds are receivers/anti-menus only: no mechanism is established that supplies such a small line menu on the necessary stock.


For the shorter shifts in §5 there is also an option using no third prime. For typical shallow prime pairs \(D=pq\) with \(\kappa<1/2\), the actual short-window kernel
\[
  Z\cap[-C M^2 n,C M^2n]\cap D^2\mathbb Z
\]
has size at most \(L n^{1-2\kappa}\). Indeed the \(t=1\) window in the [exact mixed-comb estimates](../checkpoints/original-exact-mixed-combs-and-true-high-digit-supply.md#1-sharp-mixed-windows) has size \(n^{1+o(1)}\), also after any fixed-fold enlargement, and then [typical prime-power projection](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) can be applied sequentially. After \(p^2\), the genuine normalized kernel has size \(n^{1-2\alpha+o(1)}\) (use a largest residue class in a half-size window for a lower bound). Its fixed-fold enlargements have the same exponent, so the typical \(q^2\) projection applies to this actual set. Typicality here is for nested prime pairs, not a claim about all moduli. Thus one may use the unchanged native raw residues under \(h_j=jD\), \(0\le j\le n^{\kappa-\eta}\): all the physical shifts are \(O(n^{2\kappa-\eta})<n\). The same \(j+k\) menu and divisor argument of §5 pays at most \(L n^{-\eta}\) of the original transitive pairs, retaining pairwise true old-weight orthogonality. This still does not eliminate the central \(h=0\) contribution.

### A six-degree determinant gain when the early CRT residues are regular

In the same source-only nonvertical receiver, suppose the three unknown target residues are prescribed modulo \(D=\prod_\ell \ell^{e_\ell}\). Require the three residues to be mutually different modulo each prime \(\ell\mid D\), with \(\ell\nmid6a\). Then once
\[
                         D\ge M^{1/6+\eta}
\]
for any fixed \(\eta>0\), at most \(O_\eta(1)\) actual triples are possible, not just \(L(M/D)^{1/6}\).

Here are the determinant details. Clear the rational linear relation to a primitive integral quadratic \(Q=b_0(x^2+y^2+z^2)-a_0(x+y+z)-c_0\). If \(\ell\mid a_0,b_0\) there can be no root in a fixed residue class, by primitivity. Otherwise the gradients of \(Q\) and of the score equation \(f(x)+f(y)+f(z)-d=0\) have rank two modulo \(\ell\) at any solution in the prescribed tuple of classes. The first gradient is nonzero at three distinct residues; proportionality would force the nontrivial quadratic \(f'(t)\) to agree with one affine function at three different residues (impossible since \(\ell\nmid 3a\)). This also covers \(\ell\mid b_0\) and \(\ell\nmid a_0\). If the degree-six curve splits geometrically, all rational points were already paid by bounded Bezout intersections. Otherwise choose actual monomials forming a basis of degree-\(\le L_0\) affine functions on this complete intersection, respecting the total-degree filtration. Its Hilbert polynomial is \(6L_0-3\) (the homogenized complete intersection has type \((2,3)\)), so there are \(r=6L_0+O(1)\) basis monomials and the sum of their total degrees is \(3L_0^2+O(L_0)\).

For any \(r\) actual integral points in the chosen classes, let \(\Delta\) be their evaluation determinant. At each \(\ell\), choose one actual root triple in the class as a local origin. An invertible \(2\times2\) gradient minor gives convergent integral \(\ell\)-adic power-series expressions for the two dependent coordinates in a single free coordinate increment. This follows by formal implicit inversion over \(\mathbb Z_\ell\) (unit Jacobian minor), and uniqueness in the specified residue ball follows from Hensel lifting. The free increments of the integer points all lie in \(\ell^{e_\ell}\mathbb Z_\ell\). Expanding evaluation columns, only distinct powers of the free increment can make a nonzero determinant, so \(\ell^{e_\ell r(r-1)/2}\mid\Delta\). Hence \(D^{r(r-1)/2}\mid\Delta\), whereas the archimedean bound is \(r!M^{3L_0^2+O(L_0)}\). Choose a sufficiently large fixed \(L_0\) depending on \(\eta\); the determinant must vanish. The monomials are independent on the curve, so rank deficiency produces an auxiliary polynomial of degree at most \(L_0\) not vanishing on the curve identically. Bezout gives at most \(6L_0\) actual triples.

Take ordinary prime CRT axes \(A=p,\ B=q\) in the shallow transitive supplier with \(1/3<\kappa<1/2\) at \(M=n^{2+o(1)}\). The four \(q\)-column labels are distinct and each path has three distinct \(p\)-row labels, so only its two middle labels may repeat across paths. If they do, take the first fixed target root from one of the two duplicated row-label slots; then the remaining three target residues are distinct modulo both primes. This choice of position is visible from the sources and the prescribed pairings, before any actual target is fixed. The first target still has at most \(Ln/D\) lifts in its prescribed true cell. Therefore the cost of a menu of \(J\) affine raw-moment lines from the four sources alone is \(\ll L J n^{5-\kappa}\) per bank, and the \(n^{6-3\kappa}/L\) proper supplier may avoid all such menus of size \(J\le n^{1-2\kappa-\eta'}\), for any fixed \(\eta'>0\). This is a receiver on a restricted genuine CRT population, not a proof that a source-only affine menu captures the original excess.


**Exact finite checks.** [GitHub Actions](https://github.com/Su-long-ai/math/actions/runs/49029749394/job/150810651762) at source commit \(\texttt{f97abcb1}\) ran [the CRT, carry and local-determinant script](../experiments/astra63_transitive_crt_receiver.py). In \(X=[1,84]\) it enumerated 81,746 genuine four-edge paths in the prime pair \((5,7)\), finding 15,135 proper matching representatives for cubes and 11,904 for \(x^3-2x^2+3x+4\) (one retained entry per prior column mask, not a full pair count). The first explicit example was \((1,22,12,19)\) paired with \((6,13,3,24)\). A separate exact transitive taxicab fixture \((1,12,120,264)\) against \((9,10,16,272)\) gave genuine nonzero linear and quadratic carries \(90,9820\). The signed triple formulas also checked 108 nonzero-divisor and two bounded exceptional cases for \(x^3-9x\), plus the nonsingular local determinant in 24 cases and the 25-term Weyl matrix average. This is finite evidence, not a claim that the critical low-fold model exists or that the main moment is proved.


## A genuine primitive \(p^3\) high-comb endpoint is not a true low-fold model

For every fixed integral cubic \(f(t)=at^3+bt^2+ct+e\), \(a\ne0\), and every sufficiently large prime \(p\nmid 6a\), there is a genuine \(X\subset[1,p^2]\), \(n\asymp p\), with **both** its raw \(p\)-residues and its score \(p\)-residues distinct, and one actual cyclic interval \(I\) of length \(p^2\) such that
\[
                  f(X)\bmod p^3\ \subset I .
\]
Consequently, for every prescribed constant \(0<u<1\), at least \(c_u p\) distinct primitive numerators \(b_0\bmod p\) give
\[
       \left|F\left(b_0/p^3\right)\right|\ge (1-u)n .
\]
The same holds simultaneously at \(b_0/p^3\) and \(b_0/p^3+b_1/p^3\) whenever \(|b_1|\) is at most a sufficiently small fixed multiple of \(p\). These are actual real Fourier evaluations of original integer roots, not a freely prescribed modular graph.

Indeed write \(x=r+pt\), \(1\le r<p\), \(0\le t<p\), and retain \(r\) with \(B(r)=3ar+b\) and \(f'(r)\) both units. Write \(f'(r)=p A_r+c_r\), \(0\le c_r<p\). The index \(g_r(t)\bmod p\) of the actual score bucket of length \(p^2\) is exactly
\[
 g_r(t)=B(r)t^2+A_rt+\left\lfloor \frac{c_rt}{p}+\frac{f(r)}{p^2}\right\rfloor
                       \pmod p.
\]
For fixed nonzero integer \(h=t-t'\), the difference of the two floor terms has at most two possible values. For each of those, the equation \(g_r(t'+h)=g_r(t')\) is linear in \(t'\) modulo \(p\) with nonzero coefficient \(2B(r)h\). There are at most two actual \(t'\) in the range. Including the diagonal, \(\sum_j|\{t:g_r(t)=j\}|^2\le5p\). Hence this row hits at least \(p/5\) actual buckets. Summing over \(r\), some single bucket is hit by \(\gg p\) genuine raw residues. Choose one root from each and then one per score residue, paying at most three for the last step. Rotating all the phases by the center of the chosen interval makes their real parts at least \(\cos(\pi |b_0|/p)\). This proves the near-unit claim, and choosing a smaller shared set of numerators proves the two-angle claim.

**Polynomial-height true separation.** The same actual comb and raw/score injectivity can be kept while making the true \(T_8\) diagonal scale and making the true six-fold sumset large. Put \(X_N=X+p^3N\), \(0\le N\le p^5\). Translating preserves every disclosed score modulo \(p^3\). For an ordered \(k+k\) tuple on \(X\), its scalar score equality after translation is a polynomial of degree at most two in \(N\), identically zero exactly when the actual first, second and third raw moments all match. This follows in succession by the quadratic, linear and constant coefficients, using \(a\ne0\). Every nonpersistent root of that polynomial is counted at most twice over all sampled translations. Since \(f(X)\bmod p\) is injective, there are at most \(n^{2k-1}\) candidate tuples even before using the full \(p^3\) congruence. The mean nonpersistent count is therefore \(O(n^{2k-1}/p^5)\). The weighted discrete cubic restriction estimate [Bourgain–Demeter–Guth, Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf#page=5), with coefficients supported on the actual \(X\), pays the persistent counts \(J_{4,3}(X)\ll n^{4+o(1)}\) and \(J_{6,3}(X)\ll n^{6+o(1)}\). Choose one \(N\) for which both true moments are at most a fixed multiple of their respective averages. Then \(X_N\) has polynomial height \(O(p^8)\) and
\[
              T_8(X_N)\ll n^{4+o(1)},\qquad
              |6 f(X_N)|\gg n^{6-o(1)}.
\]
The latter is Cauchy on the actual six-fold score multiplicities using \(T_{12}(X_N)\ll n^{6+o(1)}\). In contrast \(|6 f(X_N)\bmod p^3|\le6p^2\), while the averaged sampled eighth moment at the \(p^3\) grid is \(\gg n^6\) just from the primitive near-unit numerators. The actual mixed \(H(\xi)\) at any real lag is at most the true \(T_8\) by Cauchy. Thus even strong actual primitive-grid peaks, an exact small modular host, and genuine raw lift injectivity are not a substitute for true low folds or true mixed excess. The unshifted construction has critical height \(p^2\) but we make **no** true \(T_8\) claim for it; the separating translation deliberately uses the larger polynomial height.

[Finite checks](https://github.com/Su-long-ai/math/actions/runs/49032493381/job/150819542461) on \(\texttt{58b9b4c6}\) retained 102 to 164 roots at \(p=307\) in three fixed cubic examples, with seven nonzero primitive near-unit points in each; the \(p=101\) tests retained 56 and 77 roots. The translated eight-root fixture separately recomputed the actual \(T_8=66424\), \(T_{12}=70283424\), and true six-fold count 1716 at integer translation \(307^3\). This is not a counterexample to the main scalar bound or to an argument using the true low-fold hypothesis.


### A shorter genuine height by sampling an actual top-digit reservoir

For an integer \(1\le K\le p\) one can instead take all actual candidates \(x=r+pt+p^2k\), \(0\le t<p,\ 0\le k<K\), before selecting one root for each retained residue. Their bucket is exactly \(g_r(t)+kf'(r)\bmod p\); the additional Taylor terms are zero modulo \(p^3\). For each good \(r\) the bucket counts \(c_{r,j}\) have sum \(pK\) and squared sum at most \(5pK^2\), by the \(\ell^2\) norm bound for convolution of the previous counts with \(K\) shifts. Hence for each \(r\) at least \(c p\) buckets contain at least \(K/2\) actual distinct candidates. Counting \((r,j)\) again gives one \(j\) with \(\gg p\) such raw residues. Keep one of them per score residue, and cap each class to \(K_0\asymp K\) genuine candidate roots. All candidates are in \([1,p^2K]\). Select from each retained class one candidate uniformly and independently. Every sample still has the same near-unit primitive \(p^3\) comb and raw/score injectivity.

For clarity the selection is justified with actual score equation counts, not probabilistic assumptions on cubic residues. Let \(m\asymp pK\) be the number of candidates, \(M\le p^2K\) their height, and \(G(v)\) their true score sum. An actual \(j+j\)-tuple using \(v_0\) distinct roots survives with probability zero if two distinct candidates lie in one marked class, and \(K_0^{-v_0}\) otherwise. For a fixed equality/repetition pattern let \(k\) be the number of roots with nonzero total signed multiplicity and \(z=v_0-k\) the number of fully canceled roots. Then \(2z+k\le2j\). Fixing the integer multiplicity weights and using Hölder in the actual score equation bounds its count by
\[
                           m^z \int |G|^k.
\]
In fact each nonzero integer dilation of the circle preserves the \(L^k\) norm; absolute-value Hölder then gives this bound equally for unequal bounded integer weights. Dropping distinctness here is an upper bound. For \(k<4\) use the elementary fourth moment \(T_4(G)\le Lm^2\), where \(L=p^{o(1)}\). For \(4\le k\le8\), interpolate that estimate with the [true ordinary-defect bound](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height) \(T_8(G)\le L M m^4\) to obtain \(\int|G|^k\le L M^{(k-4)/4}m^{k/2}\). For \(k\ge8\) take \(L M m^{k-4}\) by the supremum \(m\). Multiplying the signed-pattern bound by \(K_0^{-v_0}\) gives costs \(\ll Lp^j\) for \(k<4\), \(\ll Lp^{k+z-2}K^{-1-k/4}\) for \(4\le k\le8\), and \(\ll Lp^{k+z-2}K^{-3}\) for \(k\ge8\), with the constants depending just on the fixed moment order and \(f\). Summing finitely many patterns and choosing one sample simultaneously below a fixed multiple of both expectations proves
\[
 T_8(X)\ll L(p^4+p^6/K^3),\qquad
 T_{12}(X)\ll L(p^6+p^{10}/K^3),\qquad
 |6f(X)|\gg p^2K^3/L .
\]
The last bound again uses Cauchy, \(n\asymp p\), and \(K\le p\). Choosing \(K\asymp p^{1/3}\) gives a polynomial-height true no-excess example \(M\ll p^{7/3}\), \(T_8\ll n^{5+o(1)}\); \(K\asymp p^{2/3}\) gives diagonal scale at \(M\ll p^{8/3}\). Any \(K=p^\eta\), fixed \(\eta>0\), separates the true six folds from the modular \(O(p^2)\) host at \(M\ll p^{2+\eta}\). At \(K=1\) this argument still makes **no** critical-height true no-excess assertion.

[Reservoir regressions](https://github.com/Su-long-ai/math/actions/runs/49032673586/job/150820128665) at \(\texttt{7d624874}\) verified the real common buckets and exact score sums for 100 and 65 retained groups with five choices at \((p,K)=(101,10)\), and 30 groups with 23 choices at \((47,47)\), always testing the actual integer roots and coefficients.


### Several independent primitive axes on the same original alphabet

The endpoint also exists simultaneously on every fixed number \(s\) of distinct prime axes, with \(D=\prod_{i=1}^s p_i\), \(n\asymp_s D\), and original height \(D^2\). For each \(i\), the same actual \(X\) has its scores in one \(p_i^2\)-interval modulo \(p_i^3\) and both raw and score readings are injective modulo \(D\). For any fixed \(u>0\) there are \(\gg_{u,s} D\) distinct **jointly primitive** angles
\[
                  v=\sum_i b_i/p_i^3,\qquad 0<|b_i|\le c_{u,s}p_i,
\]
at which \(|F(v)|\ge (1-u)n\) (take each prime sufficiently large in terms of \(s,u\)). These are primitive at every old prime, on the very same \(X\) and physical angle. This construction budgets the **product** \(D\asymp n\); it does not assert two primes each of scale \(n\) at height \(n^2\).

For a good \(r\bmod D\) require \(f'(r)\) and \(B(r)\) units at every prime, then write \(x=r+Dt\), \(0\le t<D\). The formula for the \(i\)-th top digit is the same as before with \(B(r)\) multiplied by \((D/p_i)^2\) and \(f'(r)\) replaced by \((D/p_i)f'(r)\). At a fixed true nonzero difference \(h=t-t'\), each prime \(p_i\nmid h\) leaves at most two possibilities for \(t'\bmod p_i\), independently of the actual floor side. Chinese remaindering leaves at most \(2^s\gcd(h,D)\) actual \(t'\). Since \(\sum_{1\le |h|<D}\gcd(h,D)\ll_s D\), the collision sum of a raw row across the full vector of top buckets is \(O_s(D)\). The earlier pigeonhole therefore finds one true joint bucket hit by \(\gg_s D\) different raw rows. Choosing one root per row and one per score residue costs at most \(3^s\); the latter is just the product of the cubic residue-fibre caps. At a displayed angle the phase ranges from each axis add to a width at most \(2\pi\sum_i |b_i|/p_i\), so their jointly rotated real parts give near-unit amplitude. The distinct CRT combined rational points have reduced denominator \(D^3\).

For \(1\le K\le D\) one can use the same true reservoir: at \(x+D^2k\) the \(i\)-th top bucket changes by \((D/p_i)^2 f'(r)k\bmod p_i\). Convolution in the product bucket group and the preceding collision bound give squared row count \(O_s(DK^2)\) again. After common-bucket selection and sampling, the same moment and true-fold bounds hold with \(p\) replaced by \(D\), at actual height \(D^2K\); every six-fold modular score set still has size \(O_s(D^2)\) modulo \(D^3\). Thus several simultaneous primitive combs on product-sized disjoint axes remain insufficient without real hypotheses.

[Finite independent-axis checks](https://github.com/Su-long-ai/math/actions/runs/49032964159/job/150821066041) at \(\texttt{36ece8f5}\) verified genuine raw/score distinct groups, all bucket identities, and both common signed real-angle evaluations. The pure \((11,17)\) reservoir has 156 groups with two choices and relative amplitude \(0.979923448\) at \(\pm(11^{-3}+17^{-3})\); nonpure \((5,7,11)\) has 83 groups and relative amplitude \(0.905251794\) at the analogous jointly primitive angles.


## The short primes in a guarded native mark can be made genuinely private

This strengthens the [guarded two-cycle transfer](../checkpoints/original-true-cube-all-vertex-unique-lifts.md) for true raw or score labels. On its same marked proper original octets, each of the eight short primes \(q\) can be required to mark only its own unordered true pair, even when testing all 28 pairs for **score equality up to a sign modulo \(q\)**. All eight short primes are then distinct. The short primes may also avoid zero scores at every original vertex (discard the bounded fixed head first). This is an absolute bad-inventory cut performed on the fixed original signed weight, so the physical lag and native \(p\) do not change. It is not a method to recover the short prime names from the four source roots.

Let the short bank be \(Q=n^{1/2+\eta}\) in the guarded theorem and write \(T\ge n^{5+\delta}\). Work on the monotone true score tail. By the true divisor bound we can keep a typical bank on which, for each \(q\), the total distinct ordered score collisions \(m_q\) modulo \(q\) are at most \(Ln^2/Q\), and the number of nonzero true scores zero modulo \(q\) is at most \(Ln/Q\). These selections retain a bank of size \(Q/L\). Moreover for each actual \(x\), the sum over \(q\) of its actual score class sizes is at most \(Ln\), including its diagonal. Thus in the guarded construction we can put a score-class cap \(B=L n^{1+\tau}/Q\) on each incident short prime at each vertex, for a fixed \(0<\tau<\min(1/4,\eta+\delta/2)\). This rejects only a power-small proportion of pairs **for each vertex** and preserves the guarded lower, also when the original CRT labels themselves were the raw coordinates. Use only \(q\)-classes of size at most \(B\) wherever this cap is needed.

Write \(F_{q,r}\) for the genuine sums in the score classes, and \(S_q=\sum_r |F_{q,r}|^2=n_q+C_q\) with \(n_q\le n\). The nonconstant Fourier coefficients of \(C_q\) are nonnegative, supported on nonzero multiples of \(q\), with total mass at most \(m_q\) and pointwise bound \(L\) by the ordinary binary score divisor argument. Each nonzero frequency in the true height range belongs to at most \(L\) of the short primes. In particular \(\|\sum_q C_q\|_2\le Ln\).

* If a short mark has an **extra disjoint pair** of actual roots with equal or opposite scores mod \(q\), the two pair factors at the true angle have product of absolute values at most \(S_q^2\). The marked pair is an opposite-sign pair in a common score class. The other factor is a sum over \(r\) of two class sums (with any of the fixed sign roles and with the second class \(r\) or \(-r\)); Cauchy bounds its absolute value by \(S_q\). Integrate against \(|F|^4\) from the remaining actual roots. The constant and linear terms in \(S_q^2\) together cost at most \(L(Qn^4+n^2\sqrt T)\). The additional constant Fourier coefficient of \(\sum_q C_q^2\) costs \(Ln^4\). Its nonzero part has norm at most
  \[
          L(\textstyle\sum_q m_q^3)^{1/2}\ \le L n^3/Q
  \]
  because each convolution \(C_q^2\) still has Fourier support on multiples of \(q\), coefficient bound \(Lm_q\) and total mass \(m_q^2\). Thus the final absolute term costs \(Ln^3\sqrt T/Q\). This argument includes reuse of one short prime on the other cycle and disjoint pairs of the same original sign.
* For an **extra pair sharing a vertex**, the three roots have scores in the same class up to the specified signs, and two are the original marked opposite-sign pair in a common class. The actual grouped triple Fourier factor is bounded by \(B S_q\): for example \(\sum_r |F_{q,r}|^2|F_{q,\pm r}|\le B S_q\) since the two possible classes are good when needed; alternatively use the capped common class and Cauchy together with the full \(S_q\). Hence its integral with the five remaining roots, summed over \(q\), is at most
  \[
             L\big(n^{7/2+\tau}T^{1/4}
                        + n^{3+\tau}\sqrt T/Q\big).
  \]
  Here \(I_5\le I_4^{3/4}T^{1/4}\), \(I_4\le Ln^2\), \(\|\,|F|^5\,\|_2\le n\sqrt T\), and the nonzero norm bound on \(\sum C_q\) were used. A zero-score root outside the marked pair is charged by the same estimate, replacing its Fourier factor by the capped class \(F_{q,0}\). If a marked endpoint has zero score mod \(q\), its pair lies wholly in that small zero class. There are at most \(L n^2/Q\) such original pairs summed over \(q\), by the pointwise zero-class cap and its total divisor budget. Paying the remaining six roots by \(I_6\le L n\sqrt T\) gives \(Ln^3\sqrt T/Q\) here as well.

All displayed errors are power-small relative to \(T\) in the stated range; for the weighted guarded sum, its subpower cap on each actual record is harmless. On the genuine native bank the existing self \(t(X)=t(Y)\) still costs \(Ln^4\) per prime, and otherwise each original nonzero native difference is divisible by divisor-many native primes, irrespective of how its bad inventory was upper bounded above. Averaging these errors and using Markov removes only a power-small fraction relative to \(T/p\) on the same typical native bank. No recut in these upper estimates replaces the originally signed transfer or its real phase. The surviving private short-prime certificates still price actual recovery **after** their labels are named; a subpower early list remains unproved.


### A genuinely early palette cannot name the two incident marks at any target

In the same guarded theorem, a source-only palette may even depend arbitrarily on the old native prime \(p\). It still cannot name the two incident short labels at any of the four target roots, at the following quantitative rate. Write \(P\) for the size of the old prime dyad (not the source tuple), and set \(B_p=L n^\epsilon\max(1,n/P)\) for an arbitrarily small fixed \(\epsilon>0\). For typical ordinary primes in the allowed range, we can first require every retained actual root to have score-residue fibre at most \(B_p\), while keeping the old fixed real winners \(H(\xi)\ge T/L\). For each actual root this cap fails at a power-small proportion of \(p\)'s by direct true difference divisor averaging. Apply Markov to the **original unmarked** \(T\)-ledger of exact octets, not to an already thinned native stock. This removes a power-small fraction of its original mass for typical \(p\) and changes every original \(H(\xi)\) by at most the same absolute mass. One may then run the guarded native theorem on the remaining \(p\)-dependent alphabet with that cap.

Fix the original four plus source roots and that \(p\). In the notation of the guarded theorem these plus roots are \(x_0,x_2,y_1,y_3\), while the target visible in \(t(X)\) is \(x_1\), and the target visible in \(t(Y)\) is \(y_0\). If either visible target is named as an actual integer, the equality of native binary residues determines the *score residue* of the other visible target modulo \(p\). Also \(v(X)=v(Y)\) implies the two complementary binary scores are congruent, since their differences from the respective \(v\)'s are the original \(t\)'s. Thus starting with either of the two complementary targets determines the score residue of the other complementary target instead. There are at most \(B_p\) actual lifts of that score residue. After choosing that lift, the last two target roots have a prescribed noncentral exact binary score sum, so the ordinary divisor bound costs at most \(L\) completions (discard the bounded fixed initial block to avoid the central sum). Thus any actual early shortlist of \(J\) roots for any one of the four named target positions captures at most \(L n^4 J B_p\) original octets at this \(p\). The original clipped weights are at most subpower per octet, so the same bound applies in absolute weighted mass.

Given the source and the two short primes incident to a target, the actual guarded lift is unique, so the same price holds for a \(J\)-element **joint early palette of pairs of incident primes**. The labels can be chosen from any independent short banks allowed in the original guard; no independence between the palette and the original total score dictionary is assumed. Conversely for any prescribed original source and realised target, only divisor-many short pairs can certify it. Thus the original target ledger and its compatible short-prime-pair ledger have the same lower support requirement up to subpower factors. A shortlist of one incident short prime instead costs \(L n^4 J B_pB\), where the other factor \(B\) is the chosen good score-class cap on the implicated short edge (raw equality is a subset of score congruence). This last statement is conditional only on the global short-cap pruning already established above.

Compared with the \(H(\xi)/p\) supply, every joint palette with
\[
                 J\ll n^{\delta-\epsilon}/\max(1,P/n)
\]
and fixed power slack is therefore negligible, even when it is different for every original source and every native prime. In particular for \(p=n^{1+\sigma+o(1)}\) and \(0\le\sigma<\delta\), a subpower early palette captures only a power-small fraction of the signed transfer. This is a precise **anti-prediction** result for the guarded short labels at every target vertex. It is not a score constraint on the unmarked remainder, and it gives no corresponding early menu supply for actual third-intersection parameters.
