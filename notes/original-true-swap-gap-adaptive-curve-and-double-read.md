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
