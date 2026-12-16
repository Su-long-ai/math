# Actual high-label signed carriers: uniform sub-target off-equality

2026-12-16 UTC. This gives a uniform power bound for the **nonzero**
frequencies of an exact high-label comparison. It does not bound
its protected literal equality component.

## 1. Three readings from the exact same physical pair ratios

Fix a top-cutoff step \(p\) and a bank of genuine future squarefree
\(n\asymp N=T^\nu\), allowing subpower endpoint slacks. On a
Cartesian comparison of the actual two pair sets write
\[
        a=x+nj_1,\quad c=b+nj_2,\quad x=pd,\quad
        |j_i|\le J\ll T/n .
\]
All four roots are actual smooth and units modulo \(n\); \(a,b,c\)
are old, and \(x\) is the actual one-new-prime root. Sum only
nonzero \(j_i\) with the same exact \(B=(n^2,j_i)\). This retains
every literal equality \(j_1=j_2\). Let
\(\Delta=j_1-j_2\), \(F=(n^2,\Delta)\) for \(\Delta\ne0\),
\(C=n^2/B\), \(Q=n^2/F\), \(H=\Delta/F\).
The first two coordinates below are already comparisons of the
two [original mixed-level readings](polylog-friable-energy-high-tag-double-rate.md):
if \(r_1=(j_1/B)/x\) and \(r_2=(j_2/B)/b\bmod C\),
read \(r_1-(b/x)r_2,\ (x/b)r_1-r_2\bmod C\).
For the third, reverse the original actual ratio \(a/x\):
\((1-x/a)/n\) is \(j_1/a\) at the **same** local \(q^3\) depths.
Compare it after division by \(B\) with \((b/a)r_2\).
Thus the number triple modulo 1, with inverses taken at the
true reduced denominator, is
\[
          \Omega=(H\bar x/Q,\ H\bar b/Q,\ H\bar a/Q).             \tag{1}
\]
The diagonal is exactly the zero vector. For the off-diagonal
\(\Delta\ne0\), \(H\) and all three bases are units at \(Q\),
so its common exact denominator is \(Q\).

If two off-diagonal words have identical (1), then their \(Q\)
coincides even across different labels. For shared \(Q\), both
\(F_i=n_i^2/Q\); congruence of any coordinate forces its integer
cross determinant to be divisible by \(Q\), but its absolute
size is at most \(O(TJQ/N^2)\). Thus for \(N^2\gg TJ\)
the three rational values \(H/x,H/b,H/a\) coincide exactly.
This is uniform for \(\nu>2/3\) with a fixed margin and full \(J\).
Given \(\delta=(|H|,x,b)\), the first two rational values
determine \(H,x,b\) by taking the lcm of the absolute reduced
numerators and restoring the sign and \(\delta\). The third
then determines \(a\); \(j_1=(a-x)/n\), \(j_2=j_1-FH\) and
\(c=b+nj_2\) are fixed at fixed \(n\). Thus (1) is injective
within each actual \((n,B,Q,\delta)\) slice. No complete
modular inventory has been inserted.

## 2. Complete integer-frequency RMS, including the high endpoint

Use a common complete integer frequency average (period the
lcm of all \(Q\)'s), and any fixed coefficients of absolute
value at most 1 on the original words, independent of the
three Fourier indices. Give tag \(n\) weight \(w_n\le
W=T^{\nu(1-\beta)+o(1)}\). The subscript below denotes the
nonzero part. Different \(Q\)'s are orthogonal because the
first coordinate has exact denominator \(Q\).

For shared \(Q=rD\) with \(r=\operatorname{rad}(Q)\) and
\(D=\prod_{q^2\mid Q}q\), write \(n=r d_0\), where \(d_0\)
is the actual product of lost primes. Then
\(F=d_0^2 e\), \(e=\prod_{q\parallel Q}q\).
Different \(n\)'s at fixed \(Q\) are indexed by \(d_0\).
The true smooth sums \(\sum d_0^{-1/3}\) and
\(\sum\delta^{-1/3}\) are \(T^{o(1)}\) by Rankin at this
cutoff. Weighted Cauchy over these two indices, and the
subpower many \(B\)'s per \(n\), therefore give
\[
                 \|S_{\ne0}\|_2^2\ll T^{o(1)}
         \sum_{n,B,Q,\delta} w_n^2\,d_0^{1/3}\delta^{1/3}
                                M_{n,B,Q,\delta},               \tag{2}
\]
where \(M_{n,B,Q,\delta}\) counts only actual offeq words
in the slice. Each such word itself fixes \(B,Q,\delta\).
Indeed at fixed slice the coefficient squared sum is
exactly bounded by cardinality, by injectivity.

For fixed \(n,B,Q,\delta\), choose \(x,b\) smooth multiples
of \(\delta\) (each cost \(T^{o}(T/\delta)^{1/3}\)).
Then \(a\) is in its real \(O(nJ)\)-span AP modulo \(nB\);
after \(j_1\) is read, \(c\) is in its real AP modulo \(nF\)
from \(j_2\equiv j_1\bmod F\). Both are true smooth AP
counts. Hence
\[
 M_{n,B,Q,\delta}\ll T^{2/3+o}\delta^{-2/3}
                         (J/B)^{1/3}(J/F)^{1/3}.
\]
Here \(F\le2J\), \(B\le J\); constants absorb floors.
Summing the smooth \(\delta^{-1/3}\), using \(d_0^{1/3}\le
F^{1/6}\), and counting at most \(N^{1/3+o}\) actual \(n\)
and divisor-many \(B,Q\) per \(n\), gives
\[
                  \|S_{\ne0}\|_2
       \ll T^{1/3+\nu(7/6-\beta)+o}J^{1/3}.                     \tag{3}
\]

There is a second, independent way to pay (2) at \(\nu\)
close to 1. The actual \(\delta\le2J/F\) gives
\(\delta^{1/3}d_0^{1/3}\ll J^{1/3}\).
Let \(R_M(n,J),R_A(n,J)\) be the total genuine mixed
and old pairs over \(|j|\le J\). Per \(n\), choose an
actual first root and count in its genuine \(n\)-AP:
\(R_A(n,J)\ll T^{1/3+o}J^{1/3}\). The
[uniform true smooth-gap pair inverse](polylog-friable-energy-smooth-gap-pairs.md#statement)
gives \(\sum_n R_M(n,J)\ll T^{2/3-\eta_c}\) for all
\(n\ge T^c\) with fixed \(c>0\) (both \(x=pd\) and \(a\)
are actual \(y\)-smooth). Thus the total actual Cartesian
inventory is at most \(T^{1-\eta_c+o}J^{1/3}\).
Importing this count into (2) gives
\[
                  \|S_{\ne0}\|_2
       \ll T^{1/2-\eta_c/2+\nu(1-\beta)+o}J^{1/3}.              \tag{4}
\]
For \(\beta=3/4\), \(J\le T^{1-\nu}\), the two exponents
are \(2/3+\nu/12\) and \(5/6-\eta_c/2-\nu/12\).
The smaller of the two is at most \(3/4-\eta_c/4\)
uniformly, with the affine lines crossing at
\(\nu=1-3\eta_c\). For \(\beta=3/4-\epsilon\), each
bound loses at most \(\epsilon\); choose
\(\epsilon<\eta_c/8\) with a strict margin.
Hence the offeq part is a fixed power **below the target**
for the entire high bank \(\nu\ge c>2/3\), even as
\(\nu\) approaches 1. No independent weighted old-energy
envelope is used in (4).

## 3. A deterministic two-axis option near the top

Keep \(\Omega_1\) in (1) and replace the other two by
\((H\bar b+H\bar a)/Q\), with no random packing parameter.
At fixed \(n,B,Q\) and \(g=(|H|,x)\), the first comparison
fixes \(x,H\) by no-wrap. If \(K=H(\bar b+\bar a)\bmod Q\)
is fixed, write \(\bar b_0=K/H-\bar x\bmod Q\), a unit
since \(n^2=0\bmod Q\) and the real \(b\) is a unit.
Then exactly
\[
             b\equiv b_0-n(b_0/x)^2 j_1\bmod Q .
\]
Set \(b=b_{\rm res}+r k'\) using its unique class modulo
\(r=\operatorname{rad}Q\). The chart is
\(k'\equiv k_0-d_0(b_0/x)^2j_1\bmod D\), in widths
\(O(J)\) and \(O(Ud_0)\), \(U=T/n\).
Its area divided by \(D\) is \(O(TJF/n^2)\ll1\)
for full \(J\ll U\) when \(\nu>3/4\). All actual
completions in a cluster are therefore collinear.
A cluster of size \(M\ge2\) has primitive Euclidean
direction \((s,t)\) and its actual lattice step
\(w(s,t)\), with \(w\mid D\) by squarefreeness.
Neither coordinate vanishes (each width is \(<D\) and
the slope coefficient is a unit). At primes of \(D/w\),
both \(s,t\) are units and
\(t x^2+d_0 s b^2=0\bmod D/w\).
The displayed short direction has widths \(O(J/(Mw))\),
\(O(Ud_0/(Mw))\). For fixed \(w,s,t,x\) there are at
most \(2^{\omega(D/w)}\) possible \(b\) residues; its real
AP count is \(T^o(Tw/D)^{1/3}\).
Summing direction counts over \(w\mid D\) costs a
bounded \(\sum_{w\mid D}w^{-5/3}\). One must not assume
the actual lattice direction is primitive modulo all \(D\).

The full stock at fixed \(g\) is at most
\(A_g=T^{2/3+o}g^{-2/3}(J/B)^{1/3}(J/F)^{1/3}\):
the actual \(x\) is a multiple of \(g\), and
\(\Delta\) is a multiple of \(Fg\), so both savings
are real. In repeated clusters at dyadic size \(M\),
choose \(x,H\) divisible by \(g\), the directions just
counted, and \(a\) in its true progression. Their word
count is at most \(K_g/M^2\) with
\[
 K_g=T^{2/3+o} J^{7/3}U d_0 D^{-1/3}F^{-1}
                              B^{-1/3}g^{-4/3}.
\]
Their collision count is bounded by
\(\min(MA_g,K_g/M)\le\sqrt{A_gK_g}\).
The \(g^{-1}\) square-count saving makes smooth \(g\)
Minkowski subpower after taking roots. Across shared
\(Q\), the same \(d_0^{-1/3}\)-Cauchy as above leaves
normalization \(d_0^{1/2+1/3}D^{-1/6}F^{-2/3}
\le N^{-1/6}\) up to subpowers. The repeated squared
norm is therefore at most
\(T^{2/3+o}N^{1/6}W^2 J^{3/2}U^{1/2}\).
With \(J\ll U\) and \(\beta=3/4\) its exponent is
\(8/3-4\nu/3<3/2\) for fixed \(\nu>7/8\).
The literal-stock part keeps the uniform old-pair saving
as in (4); use the weight \(g^{1/3}\) instead of
\(\delta^{1/3}\) in its proof. This achieves a fixed
two-axis option near the top without presumed
independent masks or random linear compression.

## 4. Precisely what the remaining signed bound must do

On the full original stock, \(S(t)=M_{\rm eq}+S_{\ne0}(t)\),
where \(M_{\rm eq}\) is the actual weighted literal mass
at the zero vector. Consequently almost every mode on
any polynomial-density band larger than the squared
error ratio must still have \(S(t)\) close to that mass
if it exceeds \(T^\beta\). A proof would need an
**independent upper for the same diagonal-containing form**
on such a band. An upper for a different high character
which cancels the literal equality does not suffice.

In the two-forward form, freeze true \(x,b,n,B\).
The \(j\)-rows are actual unweighted or bounded
polynomials at the same argument \((s\bar x+t\bar b)/C\).
Either free Fourier index makes the argument complete.
Cauchy row by row costs at least
\(\sum_{x,b}\sqrt{|J_x||J_b|}\ge
\sum_{x,b}|J_x\cap J_b|\), the very literal floor;
this is not an upper below the target.

A different true log reading of the actual ratios
\((a/x)^x(c/b)^{-b}\) at the same depth gives, after
division by \(nB\),
\[
 u_1-u_2-\tfrac12 nB(u_1^2/x-u_2^2/b)\bmod C,\quad u_i=j_i/B .
\]
Here all bank primes are large odd, so the truncated
logarithm is legitimate. Factor \(C=L D\) with
\(D=\prod_{q\nmid B}q\) and \(L=\prod_{v_q(B)<2}q\).
Complete the top coefficient along \(k+D t\),
\(t\bmod L\). Since \(L\ge n/B>2U/B\), this keeps
exactly \(u_1=u_2=u\); its remaining phase is
\(e_D(-k(nB/L)u^2(1/x-1/b)/2)\) in modular inverses.
This is a real linked nonzero-carrier family, but it
is not identically positive on the literal Cartesian
stock at nonzero \(k\). Positive signed amplitude of a
genuine fixed stabilized line at diagonal scale is a
different, weaker source. A comparison of these two
different diagonal behaviors is not yet justified.

A native Newton read is available without inventing a
phase from unrelated data: at the same forward and
inverse ratio \(\gamma=a/x\), \((\gamma+\gamma^{-1}-2)/n^2
\equiv (j/x)^2\bmod n\). At fixed deeper depth \(q^{s+1}\)
the finite difference \((\gamma-1)^s\) reads the \(s\)-th
power of the same local rate. For a stabilized same-\(j\)
line with subpower-bounded fibers modulo its live \(D\),
joint completion of the first \(s\) power coordinates
gives divisor-diagonal \(2s\)-moments: Newton identities
at each large bank prime force the target multiset,
and the CRT permutation menu is at most \((s!)^{\omega(D)}\).
This is diagonal-order and supplies no broadband common
linear phase across two independently moving \(x,b\).

## 5. Finite high-label control

[Exact development scan](https://github.com/Su-long-ai/math/commit/404cf70e64e5dda6aaea55378825531108857dec)
[49714972225](https://github.com/Su-long-ai/math/actions/runs/49714972225/job/153144366874)
finds at \(T=2^{22},p=29,n=37\cdot41\cdot43\cdot59,
j=-1\) a genuine **unbalanced prefix** stock of \(6\)
mixed by \(7\) old raw pairs; all 42 Cartesian words
are primitive and originally dual-singleton despite
both raw shores being plural. For example
\((a,b,c,x)=(11271,3855735,7106,3859900)\).
The required native old nonzero \(pn\)-gap reference
is zero. The complete joint fourth moment 6006 is
the independent within-shore swaps baseline, not the
whole-word permutation baseline. In true even dyads
the same scan has 394 geometrically eligible signed
high-label slots and no occupied common old/mixed row
above \(n\ge T^{5/6}\) in the chosen finite cases.
That is a controlled finite negative, not a theorem
or an inference from prefix geometry.


The [exact three-axis decoder scan](https://github.com/Su-long-ai/math/commit/bf6ff994fb775212bb97019e0152e3178934e8a5)
[49715542256](https://github.com/Su-long-ai/math/actions/runs/49715542256/job/153146243133)
audits 226,838 true unequal-gap candidates in the two nonempty
admitted stocks. It independently reconstructs each rational by
continued fractions and compares with the genuine lifted reading.
The actual dyadic \(p=29\) case has 215,640 candidates, 208,623
different raw triples, old normalized multiplicity at most 7,
and 6,009 with \(F>1\). One of these has \(B=F=31\),
\(n=54653,\ (j_1,j_2)=(-31,31)\).
The full prefix \(p=11\) case has 11,198 candidates, 4,529
different triples, and maximum raw multiplicity 36. All exact
denominators and normalized-slice tests passed. No natural loss
of an entire prime level \(d_0>1\) or cross-label frequency
collision was observed; some larger enumerations were only
pre-counted under the stated hard cap. The theoretical weighted
cross-label ledger is independent of this finite absence.

## 6. Two genuine fixed-line side results

On a stabilized affine line \(u_1v_1-u_2v_2=nj/g\), suppose
both actual integer factors \(v_i=A_i w_i\) have their
\(A_i\)'s in fixed positive rational multiplicative groups of
rank \(o(\log T)\), with actual positive integral \(A_i\), and
the residual caps satisfy \(w_1w_2'\le W_1W_2<n\).
For fixed cores, two different solutions would give
\(n\mid w_1w_2'-w_1'w_2\), as the actual old coefficients
and cores are units at the future \(n\). The bound forces
equality, and proportionality plus the same nonzero right
side makes both solutions identical. Integral group cores
cost \(T^{o(1)}\) at polynomial height: choose valuation
coordinate pivots (at most the group rank), the nonnegative
exponents are injective and their pivot product fits the
height; replacing those primes by the first rank-many
primes and applying Rankin at an arbitrarily small fixed
exponent yields the bound. This even allows both residual
caps near \(n^{1/2}\) with a strict product margin. The
hypothetical high fixed-line stock has not been shown to
supply such low-rank cores.

There is a genuine positive linked character on a stabilized
fixed line. Using the old short coefficient congruence
\(v_2=b_0\bmod u_1\), same-role matched products of two long
factors are prescribed modulo \(C u_1\), not merely \(C\);
since \(u_1\asymp U/g\) up to subpowers and \(B\le U/g\)
on the reduced row, the product menu is subpower. After
narrowing the physical \(v_2\) interval (subpower bins) so
both role product spreads are strictly smaller than their
respective moduli, joint product matches determine both
actual products. The actual nonzero affine relation then
fixes the sums, giving only whole-pair permutations and
complete joint fourth moment \(2R^2-R\) on a row of size \(R\).

For the adjusted single linked probe define the actual
\(r(v)=u_1v_1/(u_2v_2)\bmod C\) and \(s(v)=R_2\).
On live \(D\), \(r(v)=r(v')\) exactly when
\(v_2=v_2'\bmod D\), and \(r(v)r(v')=1\) exactly when
\(v_2=-v_2'\bmod D\); the loss-tier primes add no constraint.
Refine the actual interval to a width \(<u_1D/4\) and take
one side of the at-most-one inverse-pair sum midpoint,
discarding a possible center. Cost is subpower, then a factor
two. Fix an auxiliary character \(\psi\), and measure
\(Z(\chi)=\sum_v\psi(s(v))\chi(r(v))\) over the independent
linked \(\chi\). This subrow has exactly
\(\mathbb E_\chi Z=\mathbb E_\chi Z^2=0\) and
\(\mathbb E_\chi|Z|^2=R\); the joint mean fourth over
\((\psi,\chi)\) remains \(2R^2-R\).
For a fixed positive-density set of auxiliary choices,
\(\mathbb E_\chi|Z|^4\ll R^2\). Hölder and the zero real
mean then give a fixed positive fraction of nonrotated
\(\Re Z\gg\sqrt R\). Primitive filtering excludes \(o(1)\)
because the donor-bank prime sizes are \(\asymp(\log T)^{3/2}\)
and there are \(O(\log T/\log\log T)\) local constraints.
This is a genuine linked signed lower at diagonal norm
scale for a **fixed line**. It is not a common large
witness for the full original stock and not an upper.


## 7. Fixed deeper native reads extend the same estimate to every polynomial tag

Fix any \(c_0>0\), allow \(n\ge T^{c_0}\), and choose one
fixed integer \(m\ge2\) with \((m+1)c_0>2\).
Replace the per-prime read by the actual forward and
reverse pair ratios modulo \(q^{m+1}\).
Subtract 1, divide by \(q\), and remove the same unit
\(n/q\); this gives the original \(j/x,j/b,j/a\bmod q^m\).
CRT thus uses \(n^m\), not an unrelated modulus.
Set \(B=(n^m,j_1)=(n^m,j_2)\),
\(F=(n^m,\Delta)\), \(C=n^m/B\), \(Q=n^m/F\).
The exact same carriers (1) have their literal
\(\Delta=0\) zero state and true nonzero denominator \(Q\).
On a common \(Q\) bin their determinant bound is now
\(O(TJQ/N^m)<Q\) uniformly, because \(J\ll T/N\).
Thus the exact slice reconstruction in §1 still holds.

In (2) the only change is \(F=d_0^m e\), where
\(n=\operatorname{rad}(Q)d_0\) and \(e\) accounts for
partially lost powers of primes that remain in \(Q\).
There are at most \((m+1)^{\omega(n)}=T^{o(1)}\)
choices of \(Q\) per \(n\). The previous factors
\(d_0^{1/3}F^{-1/3}\le1\) and
\(d_0^{1/3}\delta^{1/3}\ll J^{1/3}\) still apply.
Nothing in the genuine AP stock count or the smooth-gap
pair inverse input changes. Consequently (3), (4) and
the uniform power saving for the offeq RMS hold **for
every polynomial tag range**, with \(m\) fixed first.
Different label size bins cost only a logarithmic sum
and can use a single common read depth. This does not
assert the sharper fixed \(\lambda=1\) two-axis chart
at those depths (it expressly used \(n^2=0\bmod Q\)).
Nor does it produce an upper on the diagonal-containing
same-ratio form.

All of these RMS statements allow any fixed bounded
weights on the actual Cartesian words, independent of
the complete Fourier indices. In particular they still
pay the noise on any prescribed auxiliary grouping
that can be named before the common frequency, if that
grouping subsequently supplies an independent signed
upper. They do not justify frequency-dependent masks
that can read and cancel their own carrier.
