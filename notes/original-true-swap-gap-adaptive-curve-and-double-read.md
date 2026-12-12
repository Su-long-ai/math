# True swap-gap row decoder, exact adaptive curves, and one-prime double reads

**Status.** Exact fourth-scale receiver, plus a centered positive supply of two real pairings modulo the **same** prime on a factorized true ledger. This is not the eighth-moment bound. A short menu of actual common paired labels, or of their integer lifts on the unrestricted original stock, is still missing.

Let \(f(t)=a t^3+b t^2+c t+e\), \(a\ne0\), and \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\). Write a real four-root row
\[
 X=(P_1,P_2;Q_1,Q_2),\quad
 v(X)=f(P_1)+f(P_2)-f(Q_1)-f(Q_2),\quad
 \ell=P_1-P_2,\quad m=Q_1-Q_2,\quad u=P_1+P_2-Q_1-Q_2 .
\]
Let \(r_v\) be the number of all such ordered rows at integer \(v\); \(T=\sum_v r_v^2\) is the original moment. Write \(L=M^{o(1)}\) for fixed degrees and fixed \(f\). A row with \(\ell m\ne0\) will be called internally distinct. The matching equation for two rows, \(v(X)=v(Y)\), is the original four-plus/four-minus equality, by reversing the signs of the second row.

## 1. Two actual pairings and their exact row fibre

Use the sums of raw cubes of actual paired differences:
\[
 h_-(X)=(P_1-Q_1)^3+(P_2-Q_2)^3,\quad
 h_+(X)=(P_1-Q_2)^3+(P_2-Q_1)^3 .
\]
These read the same actual row with two pairings; no changed root is introduced. Put
\[
 r=h_+-h_-=3\ell m u,\qquad
 h_\pm={u^3+3u(\ell\pm m)^2\over4}.                          \tag{1}
\]
At a specified nonzero integer \(r\), enumerate \((\ell,m,u)\) by the three signed nonzero divisors of \(r/3\). The four roots then have all their relative differences fixed and differ only by a common integer translation. On such a translation \(t\), the score difference is a polynomial of degree two with coefficient \(3a u\ne0\). Thus at every fixed \((v,r)\) with \(r\ne0\), there are \(L\) actual rows.

If \(r=0\) in an internally distinct row, \(u=0\). Both pairs have the same raw sum \(s\) and
\[
 4v=(3as+2b)(\ell^2-m^2).                                   \tag{2}
\]
When \(v\ne0\) the first factor divides \(4v\), so there are \(L\) choices of \(s\). Factor the nonzero difference of squares to recover \(\ell,m\), hence the row, in \(L\) choices. If \(v=0\), the crude \(r_0\le Ln^2\) suffices: each nonzero score difference has only \(L\) literal chord representations (its raw shift divides it), and the zero score difference has at most \(3n\). This is the only exceptional \((v,r)\) cell among internally distinct rows.

For comparison, the [public peer's fixed \(D,K\) fibre](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) already uses divisor enumeration and the nonzero raw-sum difference as the quadratic translation coefficient. Its label is the product of the **four cross-shore** gaps; (1) instead is a homogeneous cubic difference of two actual pairings, with the raw-sum condition built into every nonzero label. Equation (2) additionally handles the zero label at nonzero score.

## 2. A fourth-scale adaptive curve receiver

For each true score \(v\), let \(F_v(R,S)\) be any prescribed nonzero polynomial of total degree at most a fixed \(D\), over \(\mathbb R\) if desired. There is no coefficient-height assumption. The number of pairs of internally distinct rows with
\[
 v(X)=v(Y)=v,\qquad F_v(r(X),r(Y))=0,\qquad v\text{ unrestricted} \tag{3}
\]
is \(O_D(Ln^4)\), including \(v=0\). Indeed, the whole \(v=0\) population is at most \(r_0^2\le Ln^4\). For \(v\ne0\), there are at most \(D\) values of \(R\) making \(F_v(R,S)\) identically zero as a polynomial in \(S\). For each remaining actual \(X\), at most \(D\) values of \(r(Y)\) are possible, each with \(L\) rows. For exceptional \(R\), fix \(Y\) instead and use \(L\) actual \(X\)'s for each of those \(R\). Sum against the \(n^4\) possible true rows. In particular one may prescribe an entirely arbitrary menu of \(J\) integer opponent gaps after the **complete mixed row** \(X\) has been seen, for a price \(LJ n^4\). This is not an instruction to regard four roots of a solely positive or negative shore as that mixed row.

Separately, if only the first row has a pre-fixed nonzero \(r(X)\) and the second is unrestricted, there are \(Ln^3\) matching pairs: divisor enumeration of \((\ell,m,u)\) leaves a common translation with at most \(n\) choices for the first row, and \(r_v\le r_0\le Ln^2\) for the other row. Defining the same single transposition directly on a four-plus/four-minus octet gives this identical bound for its nonzero integer global change. Internally repeated rows, if not already deleted, can be paid at \(Ln^5\) per type in the original eighth moment: fixing five of their seven independent root positions leaves one opposite-sign score difference. A nonzero difference has \(L\) representations. In the zero case, one of the five initially fixed positions is determined up to \(O(1)\) choices by the other four and the genuine score equation, after deleting the cancelling pair. Multiply by the at most \(3n\) zero-difference pairs.

## 3. One-prime double read with a valid nonzero modular guard

Assume throughout this section \(M\le n^B\) for fixed \(B\). Let a nonnegative, **\(p\)-independent** weight \(w(X)\le n^{o(1)}\) on actual rows be supported on internally distinct rows, for example a guarded auxiliary CRT bank already fixed before choosing this prime. Put \(c_v=\sum_{v(X)=v}w(X)\). Suppose one has a genuine crossed signed signal at a fixed real angle \(d\):
\[
  S(d)=\sum_v e(vd)\,r_v c_v,\qquad |S(d)|\ge T/n^{o(1)}.   \tag{4}
\]
If repeated rows are present in the initial weight, the \(Ln^5\) bound just proved makes their removal harmless whenever \(T\ge n^{5+\delta}\) with fixed \(\delta>0\).

Take a dyadic ordinary prime bank \(p\asymp P\), where \(P\) is a fixed positive power of \(n\); ignore \(p=2,3\). Remove from the row weight the event \(r(X)=0\bmod p\) **before matching**. The integer \(r=0\) part has mixed mass \(\sum_v r_v c_{v,r=0}\le Ln^4\) by (2) and the full zero-score cell. Each actual remaining \(r\ne0\) is divisible by at most \(L\) primes in the bank, so summing its lost mixed mass over the bank gives at most \(LT\). For example, by Markov the loss in (4) is at most \(L(n^\eta T/P+n^4)\) at all but an \(O(n^{-\eta})\) proportion of the bank, for any fixed small \(\eta>0\). This uses the **unmatched** \(r_v c_v\) mass, not a claim about a tiny exceptional proportion after a \(p^2\) selection. If the initial input has \(T\ge n^{5+\delta}\) and \(\eta<\log_n P\), these errors and the repeat error are power-small relative to (4). The argument does not establish this guard for an arbitrary frozen prime on which the starting weight already depends.

On the retained weight use the single label vector \(\tau=(h_-,h_+)\bmod p\), and denote the labelled row mass by \(c_{v,\tau}\). Draw the two genuine rows from this **same** retained bank. The capped nonnegative pair normalization
\[
 \gamma_{v,\tau}=\min\{K,\ r_v/(p^2 c_{v,\tau})\},\qquad
 J(d)=\sum_{v,\tau:c_{v,\tau}>0}e(vd)\gamma_{v,\tau}c_{v,\tau}^2
\]
gives \(J(d)=p^{-2}S_{\rm retained}(d)+O(T/(p^2 K))\). In fact the uncapped identity is exact. A capped cell necessarily has \(c_{v,\tau}<r_v/(p^2K)\), and there are at most \(p^2\) cells at each \(v\); charge the error by \(r_v^2/(p^2K)\). Taking \(K\) sufficiently subpower above the stipulated loss retains a nonzero copy of the original signed signal. This is the same clipping mechanism as the [one-native-label supplier](https://github.com/Su-long-ai/math/blob/d482d502/notes/support-astra63-full-scale-crt-unique-feature-receiver.md), here applied to an actual pair of row labels after a justified nonzero guard. At \(d=0\), ordinary Cauchy also gives the unweighted label-match lower bound with price \(p^2\).

## 4. Four modular target pairs per row, conditional on the read values

Suppose the two roots on one shore of \(X\) have been fixed. If this is the \(Q\) shore, interchange the shore names, which negates each relevant reading. For the \(P\) shore, \(\ell\) and its sum are known. For each supplied pair \((h_-,h_+)\in\mathbb F_p^2\) with \(r\ne0\), put
\[
 B_*=2(h_++h_-),\qquad C_*={r\over3\ell}.
\]
Now (1) gives
\[
 u^4+3\ell^2u^2-B_*u+3C_*^2=0,\qquad m=C_*/u.              \tag{5}
\]
All the ways used to divide are allowed by the guard. The quartic has leading coefficient one, so there are at most four \((u,m)\) pairs. Each recovers the target pair from its raw sum and difference. Thus the two matched genuine rows have at most \(16\) ordered four-target **residue** completions per given common read pair and the two fixed shores, even without using the true score equality again. If the actual retained root lifts are unique, this is an integer bound too; without that condition one must pay actual residue multiplicities or use additional legitimate CRT data. The procedure does not itself make the common read pair a subpower menu, lift any nonzero residue, or put the final conditional bound on the unconditional stock.

## 5. A single native label if the actual shared score is already known

The exact row score \(v\) can replace the second modular pairing read when \(v\) itself is already supplied. Fix the known \(P\)-shore, with sum \(s_P\) and \(\ell\), and the one nonzero reading \(r\bmod p\). If \(p\nmid a\), (1) gives \(m=C_*/u\), \(C_*=r/(3\ell)\), and the unknown shore sum \(t=s_P-u\) obeys
\[
 4\big(f(P_1)+f(P_2)-v\big)
   =a(t^3+3tm^2)+2b(t^2+m^2)+4ct+8e.
\]
Multiply by \(u^2\). The resulting equation in \(u\) has degree five and leading coefficient \(-a\), hence at most five target residue pairs per row, or \(25\) for two rows. Use the same guard and clipping as in §3 with the single tag \(\tau=r\bmod p\) and \(p\) in place of \(p^2\); the strength of the matched signed lower bound is now \(T/(p n^{o(1)})\). A complete mixed row determines its actual \(v\), but two prescribed roots from each row's one shore generally do not. Do not treat \(v\) as source-early in the latter split.

## 6. Two supplied actual target anchors remove both scalar menus

Use the **one-label** match of §5, but allow either shore to be known in each row: orient the rows so the two known roots are the \(P\) side in both. In this orientation the shared labels read \(v_X=\sigma v_Y\) as actual integers and \(r_X=\sigma r_Y\bmod p\), where \(\sigma\in\{1,-1\}\) records whether we flipped one row. Suppose there is additionally one specified actual other-shore root in each row (or a known residue at this same \(p\)); call them \(q_X,q_Y\). The last two unknown roots \(s,t\) satisfy one true score equation \(f(s)-\sigma f(t)=D\). Their modular swap-gap matching gives
\[
 \ell_X(X^2-\alpha_X^2)=\sigma\ell_Y(Y^2-\alpha_Y^2),
 \quad X=2s-s_X,\ Y=2t-s_Y,\quad
 \alpha_X=2q_X-s_X,\ \alpha_Y=2q_Y-s_Y,                       \tag{6}
\]
where \(s_X,s_Y\) are the sums of the two known shores. This is a conic, while the score equation is cubic. Neither is supplied with the value of \(v\) or \(r\).

For \(p\nmid6a\), the nondegenerate conic cannot divide the cubic over \(\overline{\mathbb F}_p\): at infinity the conic slopes occur as \(k,-k\), and both cannot satisfy \(k^3=\sigma\). If the conic is degenerate, it is a pair of lines \(Y=\pm kX\). A common line not defined over \(\mathbb F_p\) contributes at most its center over \(\mathbb F_p\); its conjugate line or the other line does not create a new component with many \(\mathbb F_p\)-points. A common line over \(\mathbb F_p\) necessarily has
\[
 t=\psi(s)=ks+h,\qquad k^3=\sigma,\qquad h=b(k-1)/(3a),
\]
by comparing cubic and quadratic coefficients on the line. Its slope and centered placement in (6) force \(\ell_Y=k\ell_X\) and \(s_Y=ks_X+2h\). In particular the two **known** source pairs are coordinatewise mapped by the same affine permutation \(\psi\), drawn from at most three possibilities fixed by \(f,p,\sigma\). The constant vanishing for (6) likewise forces the two target anchors to satisfy
\[
 q_Y\equiv \psi(q_X)\quad\hbox{or}\quad
 q_Y\equiv \psi(s_X-q_X)\pmod p .                            \tag{7}
\]
In every remaining case Bézout bounds the number of two-root residue pairs by six (a discarded non-\(\mathbb F_p\) common line does not increase this count).

Here is an absolute price for this exceptional common-line sector, valid even before the extra \(r\)-match is imposed. Write
\[
 E_p=\sum_{l\bmod p}|\{x\in A:x\equiv l\pmod p\}|^2,\qquad
 f_0(t)=27a^2\big(f(t)-f(-b/(3a))\big).
\]
The latter is an integer polynomial. In each sign, every nonzero literal \(f_0(x)-\sigma f_0(y)\) has \(L\) representations: factor the sum or difference of the two depressed cubic values by \(z_x-\sigma z_y\), \(z_x=3ax+b\), and then solve a quadratic; zero has \(O_f(n)\) representations. Let \(N_p\) count the nonzero such literal signed score chords divisible by \(p\), including both signs and ordered positions. By averaging divisors of nonzero raw differences and nonzero score chords, for most primes in the bank,
\[
 E_p\le L(n+n^2/P),\qquad N_p\le Ln^2/P .                  \tag{8}
\]
The subpower loss can be chosen sufficiently above the divisor bounds so that these typical primes overlap those of §3.

For fixed affine permutation \(\psi\), the number of literal pairs \(x,y\in A\) with \(y\equiv\psi(x)\bmod p\) is at most \(E_p\), by Cauchy and permutation of residue classes. Thus the four known source roots required by the common line have at most \(E_p^2\) choices, and (7) allows at most \(2E_p\) literal anchor pairs after these source roots are fixed. If the true score target of \(s,t\) after centering is nonzero, the binary score divisor bound gives only \(L\) completions, for a total \(L E_p^3\).

If the true centered target is zero, use the actual three source/anchor score chords \(\Delta_i=f_0(x_i)-\sigma f_0(y_i)\); then \(\Delta_1+\Delta_2=\Delta_3\) exactly. Since \(\psi\) fixes \(-b/(3a)\) and lies on an actual common line, \(f_0(\psi(x))=\sigma f_0(x)\bmod p\). Therefore \(p\) divides \(\Delta_1,\Delta_2\), and also \(\Delta_3\) by the genuine equality, without imposing a second guard on the anchor pair. The nonzero triple choices are \(O(LN_p^2)\); one zero gives \(O(L nN_p)\); three zeros give \(O(n^3)\). Multiplying by the \(O(n)\) zero-score final pairs and applying (8) bounds the full exceptional sector by
\[
  L(E_p^3+nN_p^2+n^2N_p+n^4)
       \ll L(n^6/P^3+n^5/P^2+n^4),\qquad \sqrt n\ll P\ll n .
\]
With \(T\ge n^{5+\delta}\), this is power-small against \(T/P\) throughout this range for any fixed \(\delta>0\). In particular it can be discarded **after** the one-tag normalized match, whose actual pair coefficients are bounded by a subpower, without claiming that a pair-dependent slope deletion can be made in the row weight.

The remaining gap is supply of the two actual extra anchors (or appropriately small simultaneous menus) **with the other existing weight and lift requirements**. One unrelated \(q\)-residue on an anchor is not its \(p\)-residue and is not an actual anchor. An independently supplied legitimate unique CRT lift would suffice. Six modular pairs here are not six integer pairs without the relevant actual lift uniqueness.

## 7. Finite-field obstruction to an automatic early menu

Even the common old binary-score read does **not** obtain a subpower menu from the four source residues and the two modular equalities alone. Here is an explicit algebraic example; it is not a counterexample on the original integer stock.

Take \(f(x)=x^3\), a large prime \(p\equiv2\bmod3\), and fixed source shores \((0,1)\) and \((0,-1)\) in \(\mathbb F_p\). The old first-chord score reads are \(-q_X^3\) and \(-q_Y^3\). Their matching forces \(q_X=q_Y=q\) because cubing is bijective. Denote the other target roots \(s,t\). The common row score modulo \(p\) and the common swap gap modulo \(p\) are exactly
\[
 s^3-t^3=2,\qquad 2q^2=s^2-s+t^2+t .
\]
Writing \(U=s-t,\ V=s+t\) yields
\[
 U^3+3UV^2=8,\qquad
 q^2=\frac{(U-2)^2(U+1)}{6U}.                              \tag{9}
\]
The first equation is the smooth affine part of a Fermat cubic. On its function field, \((U+1)/(6U)\) is not a square: at \(U=-1,V^2=-3\) it has a simple zero, since \(6UV\ne0\) there over \(\overline{\mathbb F}_p\). Thus (9) defines a geometrically irreducible double cover. Its normalization has bounded genus (one may also use the fixed degrees of the original conic-cubic model). By Hasse–Weil it has \(p-O(\sqrt p)\) affine \(\mathbb F_p\)-points after removing finitely many exceptions. The zero-gap branches \(q=s\) and \(q=1-s\) are not identically satisfied: \(s\) lies on the base and \(q\mapsto-q\) is the nontrivial automorphism of the cover. Therefore their removal costs \(O(1)\) further points.

A common line as in §6 would require the fixed source map to have slope \(-1\) and \(k^3=1\) simultaneously, impossible for these primes. Hence each \(q\) has at most six pairs \(s,t\bmod p\). It follows that the old common first-chord score \(-q^3\) takes \(\gg p\) distinct values for this one fixed four-source residue pattern, with the genuine nonzero swap-gap and both congruences. A real integer lift, genuine equality of the integer scores (not only their residues), and a high-weight stock of such rows are expressly not supplied by this example.

## 8. A literal integer fifth-scale endpoint with a large pointwise early menu

The purely modular example above has a genuine integer counterpart in a different prime class. This is an obstruction to a **pointwise** small menu for the mixed source cut used by §6: the fixed two shores belong to two equal-score rows, so the four fixed roots are two globally positive and two globally negative slots of the combined octet. It is not an example with four fixed roots from one globally same-sign shore, or an obstruction to retaining a small menu only on some as-yet-unsupplied excess stock.

Take any sufficiently large prime \(p\equiv1\bmod3\). Choose an ordinary integer \(A_0\in[2,p-1]\) representing a nontrivial cube root of unity in \(\mathbb F_p\), and \(B_0=1\). There are four distinct positive integers \(a,b,c,d\), of height \(p^{O(1)}\), with
\[
 a^3+b^3=c^3+d^3,\qquad
 (a,b;c,d)\equiv \omega(A_0,B_0;B_0,A_0)\pmod p            \tag{10}
\]
for some \(\omega\in\mathbb F_p^\times\). An explicit rational construction is as follows. In the tangent plane to the diagonal cubic at \((A_0,B_0;B_0,A_0)\), use coordinates
\[
 d=A_0,\quad c=B_0+kt,\quad a=A_0+B_0^2t,\quad b=c-A_0^2t .
\]
Expansion of the four cubes gives \(t^2\) times
\[
 3A_0B_0(A_0^3+B_0^3-2A_0k)
 +t(-3A_0^2k^2+3A_0^4k+B_0^6-A_0^6).
\]
Choose \(k=k_0+p^7/(p^{20}+1)\), where \(k_0=(A_0^3+B_0^3)/(2A_0)\), and take \(t\) to be the negative constant term divided by the linear coefficient in this display. The latter coefficient at \(k_0\) is \((B_0^6-A_0^6)/4\), a nonzero rational whose \(p\)-valuation is below \(6\). Thus \(t\ne0\) and \(t\equiv0\bmod p\) as a \(p\)-integral rational. In the real topology \(|k-k_0|\ll p^{-13}\), and \(|A_0^2t|+|kt|=o(1)\) uniformly for \(2\le A_0<p\); the points \(a,d\) stay positive and near \(A_0\), and \(b,c\) stay positive and near \(B_0\). The two pairs of nearby coordinates split because \(t\ne0\); the pairs are separated because \(A_0-B_0\ge1\). Clearing a common denominator prime to \(p\) gives (10), with polynomial height by the displayed formulas.

Fix these actual four source roots. Put \(I=\{p+2,\ldots,2p-1\}\). For each \(j\in I\) use literal target shores \((ja,jb)\), \((jc,jd)\). They are two real integer rows whose true scores coincide, namely \((1-j^3)(a^3+b^3)\) for \(f(x)=x^3\). At all but \(O(1)\) values of \(j\), the eight actual roots are pairwise distinct: four distinct nonzero multiples remain distinct, and an intersection with a fixed source root determines \(j\). The old first-chord tags are \((1-j^3)a^3\) and \((1-j^3)c^3\), equal modulo \(p\) because the two root residues in (10) have identical cubes. Their common value takes \(\gg p\) distinct residues, because cubing has at most three preimages. Both native gaps (1) are the same **nonzero** residue:
\[
 r_X\equiv r_Y\equiv3j(1-j)(a-b)^2(a+b)\not\equiv0\pmod p.
\]
Here the known shore differences are opposite and nonzero, while the common raw shore sum is nonzero. The common-line exception of §6 is absent: in the pure cubic case it requires a cube-root dilation taking the ordered source pair to the ordered source pair; the transposed residues in (10) cannot be related in this way without \(A_0^2=B_0^2\).

The single set of positive integers consisting of these four sources and the four scaled rays \(aI,bI,cI,dI\) has \(n\asymp p\), polynomial height, and actual full scalar moment \(T_8=n^{5+o(1)}\). Indeed, a single ray has \(\gg p^5\) true words by Cauchy applied to its four-score sums (the scale factor cancels, so there are only \(O(p^3)\) possible sums). The [Hughes–Wooley univariate bound, Theorem 4.1 (4.2)](https://academic.oup.com/imrn/article/2022/20/15612/6291058) on the unscaled interval \([1,2p]\), followed by Minkowski on the four rays and four singletons, gives the matching upper bound \(O_\epsilon(p^{5+\epsilon})\). One may assign overlaps to just one component before applying Minkowski. More generally, choose source shores \(i(a,b)\), \(i(c,d)\) and targets \(j(a,b)\), \(j(c,d)\) in these same rays with \(i,j\in I\) and \(i\ne j\). The analogous exact equality and same two native matches hold, with the gap \(3ij(i-j)(a-b)^2(a+b)\), and \(\gg p\) admissible old read values for each fixed source \(i\). This produces \(\gg p^2\) explicit proper true words, not a claimed positive proportion of the full fifth-scale moment. It does not satisfy \(M\asymp n^2\) by this construction; the verified height assertion is polynomial. No claim is made about carrying an excess or a prescribed real signed high lag.

## 9. A three-tag decoder with no subpower menu assumption at the residue level

For a pure cube over a prime \(p>3\), \(p\equiv2\bmod3\), one can instead match the three real readings
\[
             t_{\rm old}=P_1^3-Q_1^3,\qquad u,\qquad r
\]
together on a genuinely paired ledger. Orient both rows so the two prescribed sources on each row are globally positive. Thus the native equalities have the anti-sign between rows, and the scores add to zero as actual integers. Suppose all input native residues lie in one nonzero half of the field (either the usual positive or the usual negative representatives). This rules out any pair of opposite input residues. Guard \(r\not\equiv0\pmod p\) before matching as in §3. The resulting target quadruple has **at most nine residue completions** after the four source residues are fixed. None of the three shared tag values is supplied to this decoder.

Write \(L_1,L_2\) for the two known source differences, and \(S\) for the sum of their four roots. For the four unknowns \((q,s;q',s')\), the \(u\) and \(r\)-matches give
\[
 q+s+q'+s'=S,\qquad L_1(q-s)=L_2(q'-s').
\]
The old chord and the actual score equality give
\[
 q^3+q'^3=B_1,\qquad s^3+s'^3=B_2,
\]
where both \(B_i\) are true source pair cube sums reduced modulo \(p\) and neither is zero. If \(L_1+L_2\ne0\), the first pair of linear equations expresses \((s,s')\) affinely in \((q,q')\), with linear part
\[
 \frac{1}{L_1+L_2}
 \begin{pmatrix}L_1-L_2&-2L_2\\-2L_1&L_2-L_1\end{pmatrix}.
\]
For a common infinity direction \(q'=kq\), \(s'=k's\) one needs \(k^3=k'^3=-1\) and
\[
 (L_2/L_1)(k+k'+2kk')=2+k+k'.
\]
The direction \(k=k'=-1\) is the only universal one. The other possibilities require \(L_2/L_1\in\{1,-1,-\zeta,-\zeta^2\}\), for a nontrivial cube root \(\zeta\) in the algebraic closure. The last two are not in \(\mathbb F_p\). If \(L_2/L_1\notin\{1,-1\}\), a common component must therefore be a line of slope \(-1\), since the first cubic's highest homogeneous part has three distinct directions. On a line \(q+q'=c\), its cube sum is constant in \(q\) only if \(c=0\), with constant zero, contrary to \(B_1\ne0\). Bézout gives the bound nine.

If \(L_2=L_1\), the affine relation becomes \(s=S/2-q'\), \(s'=S/2-q\). Here \(S\ne0\): otherwise the two source pairs are opposite coordinatewise after reversing their order. Adding the two cube equations gives a quadratic with highest part proportional to \(q^2+q'^2\), sharing no infinity direction with \(q^3+q'^3\). Indeed a slope satisfying both \(k^2=-1\) and \(k^3=-1\) would equal \(1\) in odd characteristic. Hence at most six pairs remain. If \(L_2=-L_1\), the raw conditions instead give \(q+q'=s+s'=S/2\). Again \(S\ne0\), since \(S=0\) would make the source pairs coordinatewise opposite. The two fixed-sum, fixed-cube-sum equations each have at most two ordered pairs. This proves the claimed bound in every case.

At \(d=0\), the nonzero-half condition can be arranged without assuming structure of the original set: choose a typical prime \(p\) at the required power scale, pay the original unmatched \(r=0\bmod p\) loss as in §3 on the **full** input, and then split the input into its two residue halves and its zero class. The zero class has \(n_0\ll Ln/P\) roots at typical primes by averaging nonzero divisors, and its eighth moment is at most \(Ln_0^6\). In particular at \(P\asymp n^{1/3}\) this is negligible under any fixed \(T_8\ge n^{5+\delta}\). Minkowski leaves a half with moment \(\gg T_8\), and its unmatched loss is bounded by the original full-input loss. Cauchy or the same clipping with \(p^3\) label bins preserves weight at scale \(T_8/p^3\). This choice of a half does not automatically preserve a prescribed nonzero signed displacement.

At the target choice \(p\asymp n^{1/3}\), the bare number \(9\) and the tag price \(p^3\) would be exactly fifth-scale **if integer target lifts could additionally be supplied at no aggregate cost**. They cannot be inferred from these claims: each mod-\(p\) target class may still contain many roots; auxiliary q-label choices and their normalized weights must actually be summed. The [literal large old-menu example](original-positive-single-shore-native-menu-obstruction.md) matches the old tag and \(r\), not this additional \(u\), and is not a counterexample to this three-tag residue decoder.

## 10. A positive integer endpoint for the remaining lift issue

Even in the regular regime of §9, the same **single** target residue quadruple can have linearly many actual completions. This is the missing lift issue, not a contradiction of the bound nine.

Use [Choudhry's positive local four-cube curve](original-positive-single-shore-native-menu-obstruction.md), near \((U,V,z)=(63,42,-1/10)\). To ensure a nonzero **actual** raw total difference, first use the tangent-conic construction of §8 near the real and modular diagonal point \((A_0,B_0;B_0,A_0)=(63,42;42,63)\). Use the same formula there with \(k-k_0=(43p)^8/((43p)^{25}+1)\), and order the second output pair in reverse so both parameter pairs are close to \((63,42)\). The denominator at \(k_0\) is a nonzero rational with prime factors only \(2,3,5,7,19\), hence the exact nonzero \(t\) is divisible by \(p\) and \(43\) in its local rational rings. The two positive rational parameter pairs have the same **exact** cube sum and reduce to \((63,42)\) at both primes, but their raw sums differ by \((B_0^2-A_0^2)t\ne0\). Use one for the fixed source argument \(z_0=-1/10\), and the other for the targets.

Put \(p>1400,\ p\equiv2\bmod3,\ N=p^3,\ D=(43p)^{15}+1\), and choose
\[
                         z_j=-1/10+43p j/D,\qquad 1\le j\le N .
\]
The arguments are distinct and stay in the positive local neighborhood. Clear the common denominators of all roots and, by multiplying by one more integer unit of size at most \(43p\), arrange that this scale is \(10\bmod43p\). The denominators are prime to both primes and uniformly of polynomial height: one can multiply the common parameter denominator by \((10D)^2\). Thus the four fixed source residues are \((273,63;672,42)\) at \(p\) and \(43\), and the four target residues are the same in channel order, for every \(j\). In the two rows use the **opposite** source pair's channel order for the target pair: channels \(3,4\) as row \(X\)'s targets, and \(1,2\) as row \(Y\)'s targets. Modulo \(p\) this exactly interchanges the two known pairs. Therefore the three tags \(t_{\rm old},u,r\) match with anti-sign and the gap is nonzero: its factors include the two source differences \(210,630\) and the nonzero raw pair-sum difference \(-378\). Both source differences are in the regular ratio \(3\) of §9. All residues are in the ordinary positive half.

The total cube score is exactly conserved by the four-cube identity, not just modulo \(p\). Outside \(O(1)\) values of \(j\), the literal octet is proper: the four channel neighborhoods are disjoint, and each quadratic takes a prescribed source value at most twice. A given target tuple arises at most twice, since each channel is a nonconstant quadratic. As in the same-sign example, every target raw pair sum, square pair sum and cube pair sum is a nonconstant polynomial, so discard \(O(1)\) more \(j\)'s to meet the frozen pair inequalities F2, F3 and F6. The source first three cube sum remains a noncube modulo \(43\) (residue \(12/10^3\)), giving F5, and the different parameter raw sums give F4. Thus the *one* residue quadruple has \(\gg N\) actual proper completions even under F0–F6.

The alphabet of all these roots has \(n\asymp N\) and polynomial height. To ensure a full fifth-scale endpoint, additionally include the dense half of \([1,N]\) whose residues lie in the same positive half modulo \(p\); its four-score support has length \(O(N^3)\) and it contributes \(\gg N^5\). The uniform polynomial-height univariate estimate of Hughes–Wooley, applied to the four quadratic index families and to the dense half, gives the upper \(N^{5+o(1)}\). The constructed fixed-source stock is still only \(O(N)\) words and there are no auxiliary unique-lift certificates in this version.

## 11. The componentwise-residue moment is already a baseline

Write \(N_\rho(s)\) for the number of actual four-root shores in residue type \(\rho\) with true total score \(s\). The three-tag graph has degree at most nine on both sides (exchange full positive and negative shores), and therefore its unweighted stock is at most \(9\sum_s\sum_\rho N_\rho(s)^2\), even when one residue type has many actual lifts. The last sum is the componentwise-residue moment
\[
 D_p(A)=\int_0^1\left(\sum_{a\bmod p}
       \left|\sum_{\substack{x\in A\\x\equiv a\bmod p}}e(\theta f(x))\right|^2
                      \right)^4\,d\theta.
\]

However the unweighted inequality \(T_8(A)\le 3p^3D_p(A)\) is **not new and does not even need the three tag constraints**: for each true total score \(s\), all its residue quadruples solve the original score conservation modulo \(p\). As long as \(p\) does not divide the leading coefficient, any first three residues leave at most three choices for the fourth. Cauchy's inequality at each \(s\) gives the stated bound, for every fixed cubic, and no half-residue restriction is needed. The new part of §9 is its constant-size list per **four fixed source residues in a jointly tagged stock**, not the above aggregate estimate.

At \(p\asymp n^{1/3}\), an \(Ln^4\) upper bound for \(D_p(A)\) would suffice. For its nonzero-score componentwise chord bank, the natural cardinality \(N_p\ll Ln^2/P\) gives only the elementary fourth-moment bound \(LN_p^3\), not \(Ln^4\). No such nontrivial upper bound for the full \(D_p\) is claimed here.

## 12. General shifted-bin decoder and signed supply without row symmetry

The three-tag decoder actually permits **arbitrary fixed shifts** in all three tags and works for every fixed cubic. After the ordinary integral depressing change \(z=3ax+b\), use the normalized score \(g(z)=z^3+\kappa z\). The tags in this paragraph are actual readings in those coordinates. At a prime \(p\nmid6a\), specify three shared discrepancies
\[
 t_X+t_Y=\tau_t,\quad u_X+u_Y=\tau_u,\quad r_X+r_Y=\tau_r
                 \qquad\text{in }\mathbb F_p ,
\]
where \(t\) is the old first chord score. The actual score equality \(v_X+v_Y=0\) remains unchanged. The constants are fixed once for the sampled bin, independently of the four source roots, and need not vanish. The decoder only requires that not both source differences \(L_1,L_2\) vanish.

Let \(S\) be the now-known raw sum of all targets, \(v,w=S-v\) the two cross-row target pair sums, and \(\alpha,\beta\) their respective raw differences. Let \(B_1,B_2\) be the two known cross-row pair score sums, prescribed by the true score equality and the first shifted tag. Assume
\[
 S B_1 B_2\ne0,\qquad 3S^2+16\kappa\ne0\quad\bmod p.         \tag{12}
\]
Then the fixed bin admits **at most \(64\)** ordered target residue quadruples per fixed four source residues, with no additional early tag values.

Indeed \(v,w\ne0\) and cubing plus the linear term gives
\[
 U(v)=\alpha^2=\tfrac13(4B_1/v-v^2-4\kappa),\qquad
 V(v)=\beta^2=\tfrac13(4B_2/w-w^2-4\kappa).
\]
Write \(D\) for the difference of the two known source sums. The gap tag is \(3u_X(L_1 m_X-L_2m_Y)+3\tau_u L_2m_Y=\tau_r\); explicitly,
\[
 (D+\tau_u-\alpha-\beta)
 \big((L_1-L_2)(2v-S)+(L_1+L_2)(\alpha-\beta)\big)
 +2\tau_u L_2(2v-S-\alpha+\beta)=4\tau_r/3.
\]
Substitute \(U,V\) for the two squares from the product \((\alpha+\beta)(\alpha-\beta)\). This is a linear expression \(a(v)\alpha+b(v)\beta=c(v)\) over \(\overline{\mathbb F}_p(v)\), with \(a,b\) affine and \(c\) having denominator dividing \(vw\) and numerator degree at most three.

Both \(U,V\) are nonsquares by their simple poles at \(0,S\). Their product has a simple pole at one of those points unless
\[
                   4B_1=4B_2=S(S^2+4\kappa).
\]
In this last case the product is \(1/9\) times the product of the quadratics
\[
 v^2+Sv+S^2+4\kappa,\qquad v^2-3Sv+3S^2+4\kappa.
\]
They are distinct, monic, and each has nonzero discriminant by (12). They cannot share both roots; hence their product is nonsquare. Consequently \(1,\sqrt U,\sqrt V\) are linearly independent over \(\overline{\mathbb F}_p(v)\). The coefficients \(a,b,c\) cannot all vanish identically: if both affine coefficients \(a,b\) vanish, then \(L_1=L_2\ne0\) and \(D=0\), and \(c\) has the uncancelled simple \(U\)-pole at zero. Thus
\[
                   (c^2-a^2U-b^2V)^2-4a^2b^2UV
\]
is a nonzero rational function (the biquadratic norm of the asserted relation). Clearing \((vw)^4\) gives numerator degree at most \(16\). Each valid root \(v\) allows at most four ordered \((\alpha,\beta)\), giving \(64\).

This version is compatible with **arbitrary genuine pre-filtered signed words**, without needing joint-label symmetry. On the original integer stock, first remove a fixed bounded set of small raw roots, if necessary, so all normalized coordinates have one sign, all normalized scores have that sign, and the actual target integers \(S,B_1,B_2,3S^2+16\kappa\) are nonzero. In the pure cubic positive case this nonvanishing is automatic. Literal repeated-source words can be removed at \(Ln^5\) in the power-excess regime. For typical primes selected from a genuine positive-power dyad before the shifted-bin choice, the loss from any of the now-nonzero anchor integers vanishing modulo \(p\) is power-small by divisor averaging on the original weighted stock, **uniformly in the physical displacement**. The same applies to the \(L_1=L_2=0\bmod p\) exception. For a given such \(p\), retain the original weights and angles, and partition by the three actual discrepancies modulo \(p\). At least one of the \(p^3\) bins carries the original signed numerator divided by \(p^3\) in its aligned real direction. Thus extra pre-filters need not preserve a row-swapping symmetry, and there is no need to select a raw half after seeing the angle. This argument does not warrant a claim about an arbitrary previously fixed exceptional \(p\), or lift the selected residue quadruples to small total integer multiplicity.
