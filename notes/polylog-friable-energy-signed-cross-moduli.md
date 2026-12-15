# Signed ordinary-modulus scattering and the exact square-level Gram

2026-12-15 UTC · **Genuine signed real-word control, not an
upper bound for the unsigned energy.**

## 1. Sign balance on the true integer diagonal

Let \(A\) be a fixed set of positive squarefree \(y\)-smooth
roots at height \(X\), \(N=|A|\). For ordinary **odd squarefree**
\(m\asymp M=X^\nu\), \(\nu>1/2\), take \(q=m^2\). Restrict
each original word to units modulo \(m\), without replacing
its actual values. At every \(p^2\parallel q\) impose the
half-depth crossed-read mask
\[
      W_p(z,A_0,B_0)=\left(\frac{z(z-B_0)}p\right).
\]
The [complete physical ray identity](polylog-friable-energy-crossed-conductor-masks.md#5-all-deep-projective-masks-are-actual-physical-filters)
sends it to \((ac/p)\mathcal R_{p^2}(H)\), where
\(H=a+b-c-d\) is the literal integer difference. This uses
\(z=-ua,\ z-B_0=-uc\), so the common unit cancels in
the quadratic symbol. CRT gives
\[
         \left(\frac{ac}{m}\right)\mathcal R_{m^2}(H).
\]

For a fixed nonsquare \(C=ac\le X^2\), the Jacobi symbol of
\(C\) is a nonprincipal quadratic character of modulus
\(O(X^2)\), with the square factors and all unit checks inserted
by divisor inclusion--exclusion. The odd conductor is squarefree;
the possible factor at 2 is handled by splitting into classes
modulo 8. Use the [Burgess theorem](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/plms/s3-13.1.524)
with integer \(t>2,\ t>1/(2(\nu-1/2))\).
Expand \(\mu^2(m)\) by a divisor \(\ell^2\). After the
remaining unit exclusions by \(e\mid abcd\), the resulting
interval lengths are \(O(M/(\ell^2e))\); surviving nonempty
intervals have this quantity at least \(1/2\). The
\(\ell\)-cost \(\sum\ell^{-2+2/t}\) is bounded, and the
\(e\)-cost is at most \(X^{o(1)}\). Thus the normalized
mean has size at most \(X^{-\sigma+o(1)}\), where
\[
       \sigma=\frac{\nu-1/2}{t}-\frac{1}{2t^2}>0.
\]
For squarefree roots \(ac\) is square only when \(a=c\);
on the true equality this forces \(b=d\), costing \(N^2\).
In particular this is suppression of actual \(H=0\) mass,
not just elimination of modular aliases.

For \(H\ne0\), \(\mathcal R_{m^2}(H)=0\) unless \(m\mid H\),
and then
\[
      |\mathcal R_{m^2}(H)|
       \le X^{o(1)}\frac{(m,H/m)}m
       \le \frac{X^{1+o(1)}}{M^2}.
\]
Only \(X^{o(1)}\) actual \(m\)'s can divide nonzero \(H\).
The entire signed averaged ledger is therefore
\[
       \ll N^2+X^{-\sigma+o(1)}E^+(A)
                    +X^{7/3-3\nu+o(1)} .
\]
At \(\nu=11/18,t=9\) this has \(\sigma=1/162\)
and the last exponent \(1/2\). This statement alone
gives **sign balance**, not small unsigned energy.
A change of variables twisting the two Gauss factors
also twists their Mellin coefficients by the same
physical sign. The compensating signs cancel; one
cannot discard just one of them to apply Burgess.

## 2. A true mixed-square receiver from an early slope

Keep a fixed rational nonzero slope \(S/D\) with
\(S,D\ne0\) of polynomial height. For another true
word \((a',b',c',d')\), let
\[
  J'=b'c'-a'd',\qquad
  x'=\frac{b'c'}{a'd'}, \qquad
  \Delta=(S+D)^2+\frac{4SD}{x'-1}.
\]
With the source slope selected early, a rational-square
\(\Delta\) costs at most \(N^2X^{o(1)}\) actual second
words, unless \(J'=0\), which is an actual diagonal
by equality of sum and product. Fix \(a',d'\) and put
\(c'=a'+b'-d'\). For any prime outside the fixed
\(C=4SD a'd'\), a nonzero denominator valuation of \(J'\)
forces \(v_p(\Delta)=-v_p(J')\). If \(\Delta=0\) then
\(J'\mid C\) and is even simpler. Otherwise its being
a square forces the signed squarefree part \(r\) of
\(J'\) to divide the radical of \(C\), up to the sign.
There are \(X^{o(1)}\) such choices. Write \(J'=r u^2\).
Then
\[
     (2b'+a'-d')^2-4r u^2=(a'+d')^2 .
\]
If \(r=1\) use divisor factorization. Otherwise this
is a quadratic norm equation with fixed nonzero
polynomial-height norm and polynomially bounded
variables. Factor ideals at primes of \(a'+d'\);
there are at most \(\tau((a'+d')^2)^2\) principal ideals
of this norm. Each contributes \(O(\log X)\) units
in the real case, since every real quadratic
fundamental unit has absolute logarithm bounded away
from zero, and at most a constant in the imaginary
case. This gives \(X^{o(1)}\) uniform choices per \(r\).
Thus a menu of \(X^{1/12-\delta-\epsilon}\) early slopes
would pay its **supplied** mixed-square sector.
Repeated independent ordinary moduli can reject
nonsquare rational discriminants by the same Burgess
test after polynomial-height denominators are cleared,
provided the modulus scale exceeds the fourth-root
conductor threshold. No early mixed candidate is
supplied by this observation: on a word's own ray
the discriminant is already \((a'-d')^2\).

## 3. Square-level crossed kernel cross-covariance

On \(q=p^2\) with all four inputs units let
\[
       F_{\mathbf x}(v,w)=a v w+bv-cw-d .
\]
Let \(K_{\rho,\eta}(\mathbf x)\) be the crossed kernel
completed in \(\chi\) but not \(\rho,\eta\), in Haar
probability normalization of the character axes.
Opening the Gauss arguments and then completing only
\(\chi\) gives
\[
 K_{\rho,\eta}(\mathbf x)
  =\frac{\varphi(q)^3}{q^2}
    \mathbb E_{v,w\in U_q}
    \rho(v)\eta(w)\mathcal R_q(F_{\mathbf x}(v,w)).
\]
Thus the exact Gram after completing the other two axes is
\[
 \mathbb E_{\rho,\eta}K_{\rho,\eta}(\mathbf x)
                      \overline{K_{\rho,\eta}(\mathbf x')}
  =\frac{\varphi(q)^4}{q^4}
     \mathbb E_{v,w\in U_q}
       \mathcal R_q(F_{\mathbf x})\mathcal R_q(F_{\mathbf x'}).
\]

In a base cell \(v_0,w_0\in U_p\), the Gram vanishes unless
both forms vanish modulo \(p\), in which case the lift
\(v=v_0+ps,w=w_0+pt\) gives two affine linear forms
\(L,L'\bmod p\) after division by \(p\). The local
Ramanujan value is \((p\mathbf1_{L=0}-1)/(p-1)\).
If gradients are independent, the two forms are
independent uniform residues, so their product has
mean **exactly zero**. If the nonzero gradients are
proportional and \(L'=\lambda L+\delta\), the
contribution of that base cell to the normalized full
Gram is exactly
\[
                  \frac{p\mathbf1_{\delta=0}-1}{p^4}.
\]
Thus even a tangent has a signed negative contribution
unless its *actual lifted affine offset* agrees.

For \(\mathbf x'=(A,B,C,D)\), assume the two determinants
\(bc-ad,BC-AD\) are units. Eliminating \(w\) gives the
integer polynomial
\[
  P(v)=(aB-bA)v^2+(dA+bC-Da-Bc)v+(Dc-dC).
\]
At a base intersection the denominator \(av-c\) is
a unit, since otherwise nondegeneracy rules out an
intersection on the first curve. Tangency is exactly
\(P(v)=P'(v)=0\bmod p\).
On two literal equality words, both curves pass
\((1,1)\); for nonproportional curves, a tangent must
therefore be at this point (there can be at most two
intersections counted with multiplicity). Its condition is
\[
           (a+b)(A-C)=(A+B)(a-c)\bmod p.
\]
Here the lift offsets agree on true equality. For two
words of the same nonzero true gap \(H\), if \(p\mid H\)
but \(p^2\nmid H\), the same base point instead has
\(\delta=(1-\lambda)H/p\), so the covariance is negative
unless the two gradients agree rather than merely
being proportional. More generally at an odd prime
where \(P\) has a unit leading coefficient, a positive
compatible tangent forces the eliminant discriminant
to be divisible by \(p^2\): a common true lift solves
\(P(v)=0\bmod p^2\) while \(P'(v)=0\bmod p\).

This is a cross-word signed transversality reduction.
A diagonal-only Cauchy at \(q=p^2\) would cost \(p N^2\)
after restoring the original normalization, acceptable
for \(p=X^\nu\) with \(\nu<1/12\). The corresponding
remaining compatible-tangent inventory on the same
actual shift, after pairing the same real offset, is
not controlled. Ignoring its negative contributions
does not yield a proof.


## 4. Small moduli still permit the strong-mode trim on the real circle

At a bank of ordinary primes \(p\sim P_0=X^\nu\), \(p>y\),
\(q=p^2\), let \(c_\chi(\theta)=N^{-1}\sum_{n\in A}
\overline{\chi(n)}e(\theta n)\) and \(M(\theta)=\sum_\chi
|c_\chi(\theta)|^4\). On a density-one set of primes, ordinary
divisor charging gives
\[
 \sup_\theta M(\theta)\ll X^{o(1)}P_0,\qquad
 \int M(\theta)\,d\theta\ll X^{o(1)}
       (P_0^2/N^2+P_0 E/N^4).
\]
For the first bound open the four Mellin coefficients and
discard their real phases; the true product equalities are
at most \(N^2 X^{o(1)}\). For the second bound keep the exact
real integral: it forces the same \(a+b=c+d\), and then
\(ab=cd\) is only the unordered diagonal. The nonzero
product differences can be divisible by \(p^2\) for at most
a bounded number of primes in the bank. A subpower slack
in Markov is taken separately for the two estimates.

For the Fourier part on \(|c_\chi(\theta)|\ge t\), use
Hausdorff--Young on the common unit numerator and
\(\sum_{|c|\ge t}|c|^{4/3}\le t^{-8/3}M(\theta)\).
After taking fourth powers the prefactor in Haar probability
is at most \(O(N^4 P_0^{-4})\). Thus the joint real and
unit-frequency fourth power is at most
\[
             X^{o(1)} t^{-8}\bigl(N^2+E/P_0\bigr),
\]
using \(\int M^3\le(\sup M)^2\int M\).
If \(t=X^{-\kappa}\) and \(8\kappa<\nu<1/12\), this pays
the strong part at a hypothetical extremizing target height
with its exponent near \(3/4\). Every imprimitive character
has zero Gauss amplitude modulo \(p^2\). This reduction
preserves the real offset throughout. The cutoff on \(c_\chi\)
depends on both the full character and the actual angle,
so the completed Gram above cannot be applied unchanged to
the remaining weak weights.


## 5. What genuine rational tangency does supply

Keep two literal words with the **same** \(H=h\). Rewrite
their forms at \(v=1+V,w=1+W\):
\(F_{\mathbf x}=h+sV+tW+aVW\), where \(s=a+b,t=a-c\) and
\(J=ah-st=bc-ad\). For a rational nonaxial contact
\((V_0,W_0)\) of two nondegenerate curves, their gradient
ratio \(\lambda\) gives the exact identity
\[
  F_{\mathbf x'}-\lambda F_{\mathbf x}
     =\mu(V-V_0)(W-W_0),\qquad \mu=a'-\lambda a .
\]
The determinant of the bilinear form changes under this
rank-one update by a multiple of \(F_{\mathbf x}(V_0,W_0)=0\).
Hence \(J'=\lambda^2J\). If \(h\ne0\) and the words are
distinct and nonaxial, \(\mu\ne0,\lambda\ne1\) and
\(K=h(1-\lambda)=\mu V_0W_0\ne0\).

Assume \(s,t,J\ne0\). Then the two numbers
\(\mu s V_0,\mu t W_0\) have sum \(-h\mu-aK\) and product
\(\mu stK\), forcing
\[
 Z^2=(h\mu+aK)^2-4\mu stK.
\]
For fixed rational \(\lambda\), clear its denominator:
\(\mu\), \(K\), and also \(Z\) have denominators dividing it.
The leading coefficient in the resulting quadratic is the
square \(h^2\), while its discriminant is a nonzero
multiple of \(-16K^2 stJ\). Completing the square now
gives a **difference of two integer squares equal to a
fixed nonzero polynomial-height integer**. Thus there are
only \(X^{o(1)}\) possible \(a'\) for each \(\lambda\),
and then at most two contact points and corresponding words.

Orient the pair by \(|J'|\le |J|\). If \(J=r j^2\) with
signed squarefree \(r\), the possible \(\lambda\)'s are
\(\pm j'/j\), \(1\le j'\le j\). This bounds the nonaxial
exact neighbours by \(j X^{o(1)}\). One can also obtain
\(N X^{o(1)}\) per word (fixing \(a'\) and solving a
binary norm equation in the general eliminant), so the
useful gate is \(\min(N,j)X^{o(1)}\). For example
\(|r|>X^{5/3+\epsilon}\) gives fewer than
\(X^{1/6-\epsilon/2+o(1)}\) such neighbours per word.
At a dyad \(|J|\asymp X^\alpha\) and \(|a|\ge X^{1-o(1)}\),
fixing three roots forces the fourth into an interval
of length \(O(1+X^{\alpha-1+o(1)})\); the genuine AP cap
gives at most \(N^3 X^{(\alpha-1)_+/3+o(1)}\) first words.
For a single prescribed \(r\), on the private-palette full
height sector one also has \(N^3 X^{o(1)}\) first words:
\(r j^2\equiv bc\bmod a\); since \((a,bc)=X^{o(1)}\),
after dividing \((a,r)\) the usual prime-power root
count and \(j\ll X\) give at most \(X^{o(1)}\) possibilities
for fixed \(a,b,c\). It is the intermediate large square
divisor inventory, not the fixed-squareclass count,
that remains uncontrolled.

For the separate axis \(V_0=0\) and \(h\ne0\), one has
\(W_0=-h/t\), \(t'=t\), and
\(t(b'-b)=(a'-a)(b-d)\). Let
\(R\asymp\max(|t|,|a'-a|)\), \(g=(t,a'-a)\).
Choose \(a,b\) freely, \(c\) in a true interval of
length \(O(R)\), \(g\mid t\), and \(a'\) in the actual
step-\(g\) progression of length \(O(R)\). One of \(b',d\)
is then in a progression with step comparable to \(R/g\)
and the other is determined. The two remaining roots are
determined by \(t'=t\) and the same \(h\). The real occupancy
cap gives \(X^{o(1)}N^2 R^{1/3}X^{1/3}\le X^{4/3+o(1)}\)
axis pairs, excluding the identical word. The other
axis is symmetric.

There is also a cheap large common-divisor filter for the
nonzero-\(h\) case. Put \(d_1=(h,s),d_2=(h,t)\), \(d_0=(d_1,d_2)\)
and \(D_0=[d_1,d_2]\). Then \(d_0D_0=d_1d_2\ge(h,J)\).
Fix \(a,b\), choose the actual \(d_1\mid s\) and
\(d_0\mid d_1\), choose \(c\equiv a\bmod d_0\), then
charge \(d_2\mid t\) and choose \(d\) in its congruences
\(d\equiv-c\bmod d_1,\ d\equiv b\bmod d_2\).
On each dyad this costs \(X^{o(1)}N^2
(X^2/(d_0D_0))^{1/3}\), including the case of overlap.
Using the \(N X^{o(1)}\) neighbour bound pays
\((h,J)>X^{1/2+\epsilon}\). This leaves the unbounded
square factors of \(J\) and ordinary nonzero modular
tangencies, whose signed cancellation is not supplied by
counting exact rational contacts.


## 6. Three orientations force same-modulus projectivity

Use the three genuine signed orientations
\((a,b,c,d),(a,b,d,c),(a,-c,d,-b)\), keeping the same real
\(h=H\). Write \(s_1=a+b,s_2=a-c,s_3=a-d\),
\(x_i=s_i-h/2\), and \(D_i=s_i'-s_i\), with the other
word having the same literal \(h\). The three eliminant
discriminants in the shifted variables are
\[
 Q_{ij}=(hD_k/2-x_iD_j-x_jD_i)^2
                +4(hx_k/2-x_i x_j)D_iD_j,\quad\{i,j,k\}=\{1,2,3\}.
\]
Indeed \(\Delta a=(D_1+D_2+D_3)/2\) and the bilinear
determinant in the \(i,j\) orientation is \(h x_k/2-x_i x_j\).
The polynomial identity
\[
   \sum_{i<j} Q_{ij}
       =\sum_{i<j}(x_iD_j-x_jD_i)^2+
                                   \frac{h^2}{4}\sum_i D_i^2
\]
rules out three exact rational tangencies between distinct
same-\(h\) words when \(h\ne0\), including all zero-component
axes. For \(h=0\) they instead force actual projectivity.

There is a stronger arithmetic statement. Work over
\(\mathbb F_p\) for \(p\equiv3\bmod4\), and suppose \(h\)
is a unit. Put \(z=2(x\times D)/h\), so \(D\cdot z=0\).
The three conditions are cyclically
\[
 z_1^2+D_1^2+2(D_3 z_3-D_2 z_2)=0.
\]
Let \(u=D+z\), \(v=D-z\). Summing the conditions and using
\(D\cdot z=0\) gives \(\sum u_i^2=\sum v_i^2=0\).
The individual conditions now give
\(u_2^2+v_3^2=u_3^2+v_1^2=u_1^2+v_2^2=0\).
Since \(-1\) is a nonsquare, \(u=v=0\) and hence \(D=0\).
For \(h=0\bmod p\) the discriminants are the three squared
projective minors instead. This acts on the very same
raw physical words even for modular tangencies.

Tensoring the three complete square-level Grams with
independent character axes on a single \(p^2\) thus kills
all nondegenerate \(h\)-unit pairs not congruent modulo \(p\);
on actual \(h=0\) it imposes projectivity modulo \(p\).
A conservative physical self-pair tax from this tensor
is \(p^3 N^2\) after square rooting (or eliminate offzero
\(h\) before Cauchy to replace \(N^4\) self pairs by \(E\)).
Congruent last-layer pairs still survive. The leading sign
of their product is not universally negative: for
\(\mathbf x=(11,17,13,13)\), \(h=2\) and
\(\mathbf e=(7,-5,3,-1)\), the three discriminants of
the perturbation are \(11332,47428,3748\), positive
integers. There are primes \(p\equiv3\bmod4\) splitting
all three positive squareclasses (apply Dirichlet in an
appropriate congruence class; their generated rational
squareclasses do not include \(-1\)). This gives positive
generic local contributions for the constructed
\(\mathbf y=\mathbf x+p\mathbf e\), not a claim that
those physical words are genuine smooth stocks.
The surviving same-residue signed covariance still
requires an arithmetic estimate.

## 7. Linked triangle removes one power of the mean tax

The three crossed kernels can share the same three
character variables instead of using six independent
ones. On \(q=p^2\) put
\[
 T_{\rho,\eta,\zeta}(\mathbf x)=
 K^1_{\rho,\eta}(\mathbf x)
 \overline{K^2_{\rho,\zeta}(\mathbf x)}
 K^3_{\bar\eta,\bar\zeta}(\mathbf x).
\]
Opening their Gauss forms and completing the shared
variables gives precisely
\[
 \mathbb E_{\rho,\eta,\zeta}T_{\rho,\eta,\zeta}(\mathbf x)
  = \frac{\varphi(q)^6}{q^6}\,
      \mathbb E_{v,w,z\in U_q}
       \mathcal R_q(F_1(v,w))\mathcal R_q(F_2(v,z))
       \mathcal R_q(F_3(w,z^{-1})).
\]
For a literal \(h=0\) word, assume
\(s,t,u,J_1,J_2,J_3,ad+bc\) are units modulo \(p\)
(with each \(J_i\) the corresponding bilinear determinant).
The first two forms \(sV+(t+aV)W\),
\(sV+(u+aV)Z\) in \(V=v-1,W=w-1,Z=z-1\)
give \(W=-sV/(t+aV),\,Z=-sV/(u+aV)\).
Multiplying the third form by the unit \(z\) gives
\(tW-uZ-cWZ\); after substitution this is
\[
       -\frac{s(ad+bc)V^2}{(t+aV)(u+aV)} .
\]
Thus the only base common root is \((v,w,z)=(1,1,1)\).
Its three lifts have rank two, with the third linear
form equal to the first minus the second.
The normalized lift average of their Ramanujan product is
\(1/(p-1)^2\), by expansion in the one free unit frequency.
Accounting for the \(1/(p-1)^3\) base probability gives
the exact positive word mean
\[
                   \frac{p-1}{p^6}.
\]
Real integration against \(e(\theta h)\) first kills the
nonzero actual \(h\), with no integer alias. On generic
true words one can exclude all the listed finitely many
bad integer prime factors by a literal divisor average
over ordinary \(p>y\). The zero determinant *as an
integer* is diagonal on \(h=0\).

The same Fourier change of variables leaves a now
coupon-free twist-space coefficient
\[
 B_{\mathbf x}(\alpha,\beta,\gamma)=
   \mathbb E_{v,w,z\in U_q}
      \mathcal R_q(F_1(v,w))
      \mathcal R_q(F_2(v/\alpha,z))
      \mathcal R_q(F_3(w/\beta,\gamma/z)).
\]
In this notation \(T_{\rho,\eta,\zeta}\) is the full
unit Fourier transform of \(B_{\mathbf x}\), in Haar
probability, with overall scale \(\varphi(q)^9/q^6\).
In particular its Gram across two words is
\(\varphi(q)^{15}/q^{12}\) times
\(\mathbb E_{\alpha,\beta,\gamma}B_x\overline{B_y}\).

For each base twist, eliminate \(w,z\) from the first
two forms. The remaining base eliminant is
\[
 \begin{split}
 P_x(v)={}&\gamma(av-\alpha d)
                  [d(a+\beta c)-a(b+\beta d)v]\\
          &+(\alpha c-bv)[b(\beta a+c)v-c(\beta b+d)].
 \end{split}
\]
A simple common base root is transverse and contributes
zero across lifts. At an isolated critical root with
rank two, the single signed lift term is exactly
\((p\mathbf1_{\delta=0}-1)/(p-1)^6\); \(\delta\) is
affine in the actual three twist lift digits. When
comparing two words, distinct linear parts of their
offsets that are not proportional give zero covariance.
Thus the outstanding algebra is common **tangencies of
the two twist discriminant surfaces**, with one further
signed affine compatibility condition, not merely a
pairwise occurrence of double roots. At the identity
twist on the true words the log-normal is
\((-s,-t,u)\), so the true shared ray still yields a
nonzero matched contribution. No norm bound for all
the other twist tangencies is asserted here.


One useful trace parametrization of this branch uses
\[
 M_1=\begin{pmatrix}-b&d\\a&-c\end{pmatrix},\quad
 M_2=\begin{pmatrix}-b&c\\a&-d\end{pmatrix},\quad
 M_3=\begin{pmatrix}c&-b\\a&-d\end{pmatrix},\quad
 I_\gamma=\begin{pmatrix}0&\gamma\\1&0\end{pmatrix}.
\]
The eliminant is the fixed-point equation of the product
\(\operatorname{diag}(\alpha,1)\operatorname{adj}(M_2)
 I_\gamma M_3\operatorname{diag}(1,\beta)M_1\).
Its scalar determinant is
\(\alpha\beta\gamma(bc-ad)(bd-ac)(cd-ab)\).
Use normalized coordinates
\(U=\alpha c/d,\ V=\beta b/d,\ W=\gamma a^2/(bc)\) and
\(R=ad/(bc),\ T=bd/(ac),\ L=cd/(ab)\). Dividing the
trace by \(-bcd\) gives
\[
  A(V,W)-U A(RV,TW),\qquad
  A(V,W)=1+V+W+LVW .
\]
The normalized determinant is
\(UVW(1-R)(1-T)(1-L)\). On the real \(h=0\) words the
factor \((1-R)(1-T)(1-L)=(stu/(abc))^2\) is already a
rational square. In particular a branch point can only
occur on the square-product subtorus. This trace formula
describes the whole branch in three linked parameters;
a common tangency bound across distinct true words does
not follow from its square factor.


### Generic branch tangencies and integral exceptional divisor

For literal equality words the three orientation determinants
multiply to \((s t u)^2\). On the square cover
\(\alpha=A_0^2,\beta=B_0^2,\gamma=C_0^2\), each
projective branch is a plane cubic in the original word
coordinates:
\[
     C_\tau(a,b,c)=T_\tau(a,b,c,a+b-c)
                    \mp 2s t u A_0 B_0 C_0 .
\]
The generic member is smooth. For example at \(A_0=0\)
and \(\beta=1\) the trace pencil is
\(-\gamma ad(a+c)-bc(d+b)\). The two three-line products
have no common singular base point: their pairwise line
intersections are checked directly with \(d=a+b-c\).
Bertini away from the base points therefore gives a
smooth generic pencil member, and openness gives
generic smoothness in the original torus.

The locus of repeated components has parameter
dimension at most one. In fact the restrictions on two
axes factor as
\[
 \begin{aligned}
 s=0:\quad&(\alpha+1)ac[(\gamma-\beta)a+(\beta\gamma-1)c],\\
 t=0:\quad&(\beta+1)ab[(\alpha-\gamma)a+(\alpha\gamma-1)b].
 \end{aligned}
\]
A repeated component of a nonzero cubic must be a line,
and makes each restriction either zero or have a
multiple intersection; this forces one hypersurface
from each of the two distinct lists displayed by the
factorizations. The cubic can vanish identically only
at the universal origin twist. Indeed on \(u=0\) the
restriction is
\([\,\gamma a^2+b^2\,][\,(\alpha\beta-1)a+(\alpha-\beta)b\,]\).
Thus \(\alpha=\beta=\pm1\); the negative case has
identically zero trace but nonzero \(s t u A_0 B_0 C_0\),
and the positive case forces \(\gamma=1\) from \(s=0\).

Away from the universal origin, the incidence
\((\tau,y):C_\tau\text{ singular at }y\) has dimension
at most two (singular reduced cubic has finitely many
singular points; repeated locus dimension at most one).
Intersecting with \(C_\tau(x)=0\), a nontrivial equation
in the projective \(x\)-plane, therefore gives a locus of
dimension at most three over the four-dimensional
\((x,y)\) space. Away from that exceptional incidence,
\(\partial_y C_\tau\ne0\). Over the smooth branch locus
of a fixed generic \(x\), the total family
\(C_\tau(y)=0\) is smooth by this derivative.
Characteristic-zero generic smoothness of its projection
to the \(y\)-plane shows that generic \(y\) has only
transverse intersections with the smooth branch of \(x\).
The relevant branch from a genuine critical point is
indeed smooth: at a valid nonidentical double root,
\(\partial_\gamma P_x\ne0\) by the unit Möbius derivative
conditions, which also makes the corresponding branch
discriminant gradient nonzero. At the universal origin
the valid normal is the linear projective read \((-s,-t,u)\).

Consequently smooth nonorigin branch tangencies have a
fixed-degree proper algebraic exceptional locus in true
\((x,y)\) over \(\mathbb Q\). One may take a polynomial
integer eliminant that also detects **compatible lifts**:
choose a regular nonorigin chart and include
\(\Delta_x,\Delta_y\), the **squares** of the pairwise
gradient minors, and \(z L-1\), where \(L\) is the
product of the unit/open factors selected by the chart,
including one of \(\alpha-1,\beta-1,\gamma-1\).
The projection is nondense, so its elimination ideal
itself contains a nonzero fixed polynomial in \((x,y)\).
Clearing its fixed rational denominators is harmless
away from finitely many primes. An actual compatible
lift at \(p^2\) makes both discriminants zero mod \(p^2\)
and the unsquared gradient minors zero mod \(p\);
its existence therefore forces divisibility of this
integer eliminant by \(p^2\).
This is a finite-degree receiver rather than a
quantitative bound for weighted modular tangencies.
Plain divisor averaging on a nonzero eliminant
cannot be called a gain beyond the Gram normalization.


## 8. A fixed-power bound for the clean exact tangent component

This section counts literal rational tangencies of **two actual words with
the same nonzero integer** \(h\); it is not a statement about near-tangency
modulo an ordinary prime. Let \(G\) be the maximal gcd of an actual row
in the source matrices being counted. Write \(\ell_h^2\) for the largest
square dividing \(|h|\). Suppose
\[
 |h|\ge X^{1-o(1)},\quad
 \ell_h,\ (h,J),\ G,\ \delta_H\le X^{o(1)},\quad J=ah-st\ne0.
\]
Here \(\delta_H\) is the positive generator of the image under the
shift \(H\) of the **saturated integer lattice of the actual tangent
line**. In particular the assumption on \(\delta_H\) is not a
statement about \((h,J)\). On this sector the number of ordered,
distinct same-shift tangent pairs is \(X^{13/9+o(1)}\).

**Primitive directions per source.** Use the shifted coefficients
\((h,t,s,a)\) of the matrix \(\bigl(\begin{smallmatrix}h&t\\s&a\end{smallmatrix}\bigr)\).
A primitive zero-shift direction is \((0,T,S,A)\), with
\(K=\max(|A|,|S|,|T|)\ll X\). The determinant on the pencil is
\(J u^2+Luv-STv^2\), where \(L=hA-sT-tS\). Tangency means
\(L^2=-4JST\). The axes \(ST=0\) give at most two primitive rays
because \(L=0\). Otherwise \(g=(|S|,|T|)\) divides \(L\), hence \(g\mid h\)
by primitivity. Parametrize \(J=\epsilon rj^2\),
\(S=\sigma g r_1 u_0^2,\ T=\tau g r_2 v_0^2\), with positive
squarefree \(r,r_1,r_2\), \(r_1r_2=r,\ \sigma\tau=-\epsilon\), and
coprime positive \(u_0,v_0\). For one sign \(\kappa\),
\[
 (h/g)A=Q=\sigma t r_1 u_0^2+\tau s r_2 v_0^2+\kappa 2rj u_0v_0,
 \qquad
 (\sigma t r_1)Q=(\sigma t r_1 u_0+\kappa rj v_0)^2
                       -\epsilon r h a v_0^2 .
\]
Thus \(D=\prod_{p\mid |h|/g}p^{\lceil v_p(|h|/g)/2\rceil}\)
divides the displayed linear form. The lattice determinant is
\(D/(D,\sigma t r_1,rj)\), at least \(|h|/[g\ell_h(h,J)]\)
because \(rj\mid |J|\). The box containing \((u_0,v_0)\) has
area \(O(K/(g\sqrt r))\). A symmetric box of area \(U\) contains
\(O(1+U/\det\Lambda)\) points primitive in \(\mathbb Z^2\) from a
rank-two sublattice: adjoin the origin and triangulate if
noncollinear (every triangle costs at least half a determinant);
the collinear case gives at most two primitive points. Summing
over divisors \(g,r_1,r_2\) and signs proves at most
\[
 X^{o(1)}\bigl(1+K\ell_h(h,J)/(|h|\sqrt r)\bigr)
\]
rays through a source. For the clean sector this is \(X^{o(1)}\)
throughout \(K\ll X\). No size condition on \(stJ\) or prior fixed
ratio is required for this primitive-direction calculation.

**Many sources on small-height tangent lines.** Now use the original
physical matrix \(M=\bigl(\begin{smallmatrix}a&b\\-c&-d\end{smallmatrix}\bigr)\)
and recover its two actual pairs of roots as rows. An integral tangent
point of the determinant quadric is represented projectively by
\(R=u v^{\mathsf T}\) with primitive integral column vectors \(u,v\);
put \(V=\|v\|_\infty\). Take integral unimodular bases \((v^\perp,w)\)
with \(v\cdot w=1\) and \((u,z)\) with \(\det(u,z)=1\).
In the tangent plane every integral matrix has first transformed column
\(g u\) and second transformed column \(\alpha u+g'z\).
The saturated tangent-line lattice contains primitive \(R\), so in
its quotient by \(R\) the line has a primitive pair \((A_0,B_0)\);
the source then has \(g=\beta A_0,\ g'=\beta B_0\).
For a nondegenerate source both are nonzero. Same-row and same-column
minors of its primitive Plücker vector include, respectively,
\(\pm A_0 u_i^2\) and \(\pm B_0 v_j^2\): use a lift with
quotient \((A_0,B_0)\) and wedge with \(R\). Thus at Plücker
height at most \(B\), \(0<|B_0|\le B/V^2\).

Fix a dyad for \(V\), a \(v\) in it, and the dominant \(u\)-row
\(i\). There are \(N^2\) choices of its actual row.
It gives \((L_i,\xi_i)=(gu_i,(Mw)_i)\), with \(L_i\ne0\);
choose the signed divisor \(u_i\mid L_i\), and then \(A_0\mid g\),
at a subpower cost. For each \(B_0\), the other \(u\)-coordinate
satisfies the determinant equation \(u_1\xi_2-u_2\xi_1=\beta B_0\).
Modulo \(|u_i|\) this gives at most
\((u_i,\xi_i)\le(L_i,\xi_i)\le G\) classes, each with \(O(1)\)
representatives because \(|u_i|=\|u\|_\infty\).
It then fixes the other second-column coordinate, hence \(M\) and
the actual line. There are \(O(V^2)\) choices of \(v\) in the
dyad, cancelling the \(1/V^2\) in the \(B_0\) count. Consequently
the number of actual source-line incidences of height at most
\(B\) is \(N^2 B G X^{o(1)}\).

**Combine only on the genuine clean sector.** Choose a basis \(e,z\)
for the saturated line lattice with \(H(e)=0,\ H(z)=\delta_H\).
The primitive direction is \(e\), and
\(M\wedge e=(h/\delta_H)(z\wedge e)\). Contracting with the fixed
shift linear functional gives \(h e\), so
\[
  \|e\|_\infty\delta_H\ll B\ll
  \|e\|_\infty\delta_H X/|h| .
\]
The affine line at fixed \(h\) has actual roots in a true progression
of length \(O(1+X/K)\) in one dominant coordinate. The friable
AP occupancy bound caps its mates by \(X^{o(1)}(X/K)^{1/3}\)
for \(1\le K\ll X\). For \(K\le X^{2/3}\) use the incidence
bound, \(B\le K X^{o(1)}\), and \(N^2\le X^{2/3+o(1)}\).
The cost is \(X^{1+o(1)}K^{2/3}\le X^{13/9+o(1)}\).
For \(K\ge X^{2/3}\) use \(N^4\le X^{4/3+o(1)}\) sources
with \(X^{o(1)}\) directions each. The same occupancy gives
\(X^{4/3+o(1)}(X/K)^{1/3}\le X^{13/9+o(1)}\).
Sum dyadic \(K\).

The cutoff can also be optimized for a fixed dyad \(\delta_H\asymp D_0\):
assuming the other clean gates, take \(K=X^{2/3}/D_0\) when this
is between \(1\) and \(O(X)\). The same two estimates give
\(X^{13/9+o(1)}D_0^{1/3}\). In particular it saves a fixed power
against the \(X^{3/2}\) bookkeeping scale when
\(D_0\le X^{1/6-\eta}\) with fixed \(\eta>0\).

This does not pay the unrestricted exact-component inventory:
even squarefree \(h\) coprime to \(J\) does not force \(\delta_H\)
small. On that simpler gate, each prime factor of \(\delta_H\)
requires both contact sums \(u_1+u_2\) and \(v_1+v_2\) to vanish
modulo the prime. The resulting rank-two lattice incidence can
absorb the large \(\delta_H\) tax, but rank-one populated boxes
still reach the \(X^{3/2+o(1)}\) boundary. Neither \(h\) nor
\(\delta_H\) must be friable. This result also says nothing
about the number of genuinely modular compatible tangencies or
the signed weak fourth moment.
