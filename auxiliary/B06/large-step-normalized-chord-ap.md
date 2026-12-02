# B06: a quadratic-section bound for long normalized-chord progressions

**Status: PROVED for the stated one-AP endpoint count.** This is a local integer theorem, not a closure of the global scalar eighth moment.

## Theorem

Fix an integral cubic
\[
P(T)=A T^3+B T^2+C T+D_0,\qquad A\ne0.
\]
Fix constants \(0<c_q<C_q\), \(C_x,C_s>0\). Let \(n\ge2\), let
\[
c_q n\le q\le C_q n,\qquad 1\le s\le C_s n^4,
\]
and let \(b\in\mathbb Z\). For the supplied length-\(n\) progression
\[
\mathcal I=b+s\{0,1,\ldots,n-1\},
\]
count ordered non-diagonal integer endpoints satisfying
\[
|x|,|y|\le C_x n^2,\qquad q\mid x-y,\qquad
d(x,y):=\frac{P(x)-P(y)}q\in\mathcal I.
\]
Then, for every \(\varepsilon>0\),
\[
\boxed{\#\{(x,y)\}\ll_{P,c_q,C_q,C_x,C_s,\varepsilon}n^{1+\varepsilon}.}
\tag{1}
\]
The estimate is uniform in the offset \(b\), and counts all integer endpoint pairs, not merely pairs from a selected \(n\)-element root set. It therefore applies to every actual normalized-chord bank contained in this root box.

If \(s=\ell^e\) is a prime power, the stronger bound
\[
\boxed{\#\{(x,y)\}\ll_{P,c_q,C_q,C_x}n}
\tag{2}
\]
holds. For squarefree steps the bound is \(n^{1+o(1)}\) as well. In particular, the required range \(n^{11/5}<s\lesssim n^4\) is covered; the lower threshold \(n^{11/5}\) is not needed by this argument.

The proof does not require \(q\) to be prime, any derivative to be a unit modulo \(q\), or the progression to avoid the central score region. It excludes the diagonal \(x=y\); if diagonal pairs are wanted, add at most \(n\) pairs from a root set of size \(n\).

## 1. Exact depressed-cubic section

Put
\[
X=3Ax+B,\qquad Y=3Ay+B,\qquad
K=9AC-3B^2.
\]
A direct expansion gives
\[
27A^2P(x)=X^3+KX+C_P,
\]
where \(C_P=27A^2D_0-9ABC+2B^3\) is independent of \(x\).

Write
\[
x-y=qm,\qquad m\ne0,\qquad S=X+Y.
\]
Then \(X-Y=3Aqm\), and
\[
X^3-Y^3=(X-Y)\frac{3S^2+(X-Y)^2}{4}.
\]
Consequently the following is an exact integer identity, with no discarded sign or carry:
\[
\boxed{
36A\,d(x,y)
=m\bigl(3S^2+9A^2q^2m^2+4K\bigr).
}
\tag{3}
\]

For fixed signed \(m\), the progression condition gives
\[
S^2=
\frac{36A(b+sj)-m(9A^2q^2m^2+4K)}{3m},
\qquad 0\le j<n.
\tag{4}
\]
Thus \(S^2\) lies in a real interval of length
\[
\Delta_m=\frac{12|A|s(n-1)}{|m|}.
\tag{5}
\]
The inverse image of any real interval of length \(\Delta_m\) under \(S\mapsto S^2\) is contained in at most two intervals, each of length at most \(\sqrt{\Delta_m}\). This remains true when the interval meets or crosses zero; no noncentrality assumption is hidden here.

## 2. The degree-two norm and its prime-power lanes

Reducing (3) modulo \(36|A|s\), define
\[
N=36|A|s,\quad
g_m=\gcd(3m,N),\quad D_m=N/g_m,
\]
and
\[
R_m=36A b-m(9A^2q^2m^2+4K).
\]
If \(g_m\nmid R_m\), this \(m\)-section is empty. Otherwise division by \(g_m\), followed by inversion of \(3m/g_m\) modulo \(D_m\), gives one genuine square congruence
\[
S^2\equiv c_m\pmod{D_m}.
\tag{6}
\]

For every integer \(D\ge1\), set
\[
\rho(D)=\prod_{\ell^e\parallel D}\ell^{\lceil e/2\rceil}.
\]
The roots of \(z^2\equiv c\pmod D\) lie in at most \(4^{\omega(D)}\) residue classes modulo \(\rho(D)\), and \(\rho(D)\ge\sqrt D\). Locally, for odd \(\ell\), a square congruence has at most two classes at this reduced pitch: if the target valuation is below \(e\), it must be even and one divides out its square part; if the target is zero modulo \(\ell^e\), the roots are multiples of \(\ell^{\lceil e/2\rceil}\). At \(\ell=2\), four classes suffice. CRT gives the stated global cover.

The coefficient \(m\) need not be invertible modulo \(s\). The exact reduced modulus still obeys
\[
g_m=3\gcd(m,12|A|s)
\le36|A|\gcd(m,s),
\qquad
D_m\ge \frac{s}{\gcd(m,s)}.
\tag{7}
\]
Combining (5)--(7), the number of possible integer \(S\)'s for this fixed \(m\) is
\[
\begin{aligned}
N_m
&\ll 4^{\omega(D_m)}
 \left(1+\frac{\sqrt{\Delta_m}}{\sqrt{D_m}}\right)\\
&\ll_P 4^{\omega(N)}
 \left(1+\sqrt{\frac{n\,\gcd(m,s)}{|m|}}\right).
\end{aligned}
\tag{8}
\]
Each pair \((m,S)\) determines at most one ordered pair \((x,y)\), since \(X-Y=3Aqm\), \(X+Y=S\), and the affine root change is injective.

The root-height and \(q\asymp n\) assumptions give \(|m|\ll n\). The non-coprime sections are summed without pretending that \(\gcd(m,s)=1\):
\[
\begin{aligned}
\sum_{1\le m\ll n}\sqrt{\frac{\gcd(m,s)}m}
&\le
\sum_{r\mid s}\ \sum_{\substack{m\ll n\\r\mid m}}
       \sqrt{\frac r m}\\
&\ll \sqrt n\sum_{r\mid s}r^{-1/2}.
\end{aligned}
\tag{9}
\]
Including both signs of \(m\), (8)--(9) yield the explicit bound
\[
\boxed{
\#\{(x,y)\}
\ll_P 4^{\omega(36|A|s)}\,
n\left(1+\sum_{r\mid s}r^{-1/2}\right).
}
\tag{10}
\]
Since \(s\le C_s n^4\), both factors beyond \(n\) are \(n^{o(1)}\), proving (1).

For \(s=\ell^e\), the number of prime factors of \(36|A|s\) is bounded in terms of \(P\), and
\[
\sum_{r\mid s}r^{-1/2}
\le\sum_{j\ge0}\ell^{-j/2}
\le(1-2^{-1/2})^{-1}.
\]
This proves the linear prime-power bound (2). For squarefree \(s\), the divisor sum is \(\prod_{\ell\mid s}(1+\ell^{-1/2})=s^{o(1)}\); the same \(n^{1+o(1)}\) conclusion follows. The general divisor bound handles smooth-power mixtures without a coprimality hypothesis.

## 3. A genuine non-coprime obstruction

The coprime shortcut is false even on a noncentral, large-score family. Let \(n\) be even,
\[
P(T)=T^3,\quad q=n,\quad s=n^3,
\]
and for \(1\le t\le n/2\) take
\[
y_t=nt,\qquad x_t=n(t+n).
\]
These are \(n\) distinct positive endpoints in two disjoint blocks, all \(O(n^2)\), and
\[
x_t-y_t=q\,m,\qquad m=n,\qquad \gcd(m,s)=n.
\]
Their actual normalized scores are
\[
d_t=\frac{x_t^3-y_t^3}{n}
=n^5+3n^4t+3n^3t^2
=s\bigl(n^2+3nt+3t^2\bigr).
\tag{11}
\]
Thus all \(n/2\) genuine chords lie in the same residue class \(d\equiv0\pmod s\), while their progression indices differ successively by \(3n+6t+3>n\). A length-\(n\) AP in that residue class contains at most one of these witnesses.

This example has three uses:
1. one cannot invert \(m\) modulo \(s\) or silently assume coprimality;
2. replacing a supplied length-\(n\) AP by the whole congruence class loses real information (the class can contain \(\asymp n\) chords);
3. the interval-length step in (5) is essential, while the divisor average (9) pays the non-coprime sections.

## 4. Local fourth-energy consequence and scope

Fix \(q\) and a root set \(A\subset[-C_xn^2,C_xn^2]\) with \(|A|=n\). Let \(r(d)\) count nonzero actual ordered \(q\)-stride chords with normalized score \(d\), restricted to one supplied length-\(n\) AP. By (1),
\[
W:=\sum_d r(d)\ll n^{1+o(1)}.
\]
For each nonzero \(d\), the exact integer difference \(qd=P(x)-P(y)\) has only \(M^{o(1)}\) ordered lifts in a polynomial-height box: the signed gap divides the nonzero difference, and fixing it leaves a quadratic equation for the other endpoint. Hence \(\|r\|_\infty\ll M^\eta\) for every fixed \(\eta>0\). It follows that
\[
\begin{aligned}
E_+(r)
&=\|r*r\|_2^2
 \le \|r*r\|_\infty\|r*r\|_1\\
&\le \|r\|_\infty W^3
 \ll M^\eta n^{3+o(1)}.
\end{aligned}
\tag{12}
\]
For a union of \(J\) supplied APs the same argument gives
\(E_+\ll M^\eta J^3 n^{3+o(1)}\), provided the APs are fixed before the endpoint pairs in the counted role are exposed.

This is a positive fourth-energy cut for a supplied AP-restricted bank. It is not a bound for arbitrary post-selected APs, does not control mixed signed aliases by itself, and does not close the unrestricted scalar eighth moment.

## 5. Successor

The single-AP endpoint theorem is closed. The next live task is to integrate (12) into the actual normalized chord bank: determine the largest adaptive number \(J\) of pre-exposure APs allowed by the current bank labels, preserve the exact endpoint weights and signed role, and compare the resulting \(J^3n^3\) budget with the live main exponent ledger. In parallel, keep the central-score, squarefree-step, and prime-power-step cases separate when testing whether a stronger aggregate saving is available.
