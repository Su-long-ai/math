# A rough short ray pays the full smooth-shell score-pair moment

16 December 2026 UTC. **Proved for true rough ordinary words.** This is
a paired, shell-gated difference estimate, not an upper for the
original one-score trace. Its gain over the ungated centered score
lattice comes from separating an actual smooth prefix from an actual
rough primitive ray in an equality of integers. Everywhere a reduced lower mark
scale lies in \([1/y,1)\), replace it by \(1\); this changes
displayed bounds by subpower factors at most.

## Statement

Freeze \(y\le C(\log X)^{3/2}\). A number is smooth if all its prime
factors are at most \(y\), and rough if all its prime factors are
greater than \(y\); \(1\) belongs to both stocks. For a nonzero signed
integer \(h\), write \(h_B=\prod_{p\le y}p^{v_p(|h|)}\).
Write \(\lesssim\) for an upper bound up to \(X^{o(1)}\), uniformly
at polynomial heights. We use the elementary count
\(\Psi(L,y)\lesssim L^{1/3}\) for \(1\le L\le X^{O(1)}\),
obtained from the truncated Euler product at \(1/3\).
All use of divisor bounds is at nonzero polynomial-height integers.

Let \(T=X^{\Omega(1)}\le X^{O(1)}\), \(1\le A\le D\le O(T)\),
and \(U\ge1\), \(DU\ll T\). The score stock consists of actual words
\[
 (d,k),\qquad D\le d\le yD,\quad d\ {\rm smooth},\quad
 1\le k\le U,\quad k\ {\rm rough},\quad dk\le T .
\]
Arbitrary restrictions on this stock are allowed. Extra actual
subpower multiplicities can be restored at the end. Define \(B(\Delta)\)
to count ordered pairs of these words with \(d_1k_1-d_2k_2=\Delta\).
Then
\[
 \boxed{\quad
 \sum_{\substack{\Delta\ne0\\\Delta_B\ge A}} B(\Delta)^2
 \ \lesssim\ DU+\frac{U^{8/3}D^{4/3}}{A}+U^3D^{1/3}.
 \quad}                                                     \tag{1}
\]
The zeros have not been charged to this shell. For \(A=D=T^\nu\),
\(U\ll T/D\), and \(\nu\ge 3/4\), the right side is \(\lesssim T\).

Let \(r_T(\Delta)\) be the true (possibly nonprimitive) ordered
difference count of positive smooth roots through \(T\). Suppose
\(1/3+\gamma<\beta\), \(\gamma\ge0\), and \(K_\gamma\ge1\)
bounds the **proper primitive** effect through every height
\(L\le T\), with the cutoff \(y\) frozen:
\[
 \sum_{\Delta\ne0}\Delta_B^\gamma
         \#\{\text{proper ordered comparisons of primitive
                    }L\text{-books of score }\Delta\}
 \ \lesssim\ K_\gamma L^\beta .                              \tag{2}
\]
Here primitive means the two roots are coprime. Proper can
exclude pairs sharing an absolute root, and can otherwise exclude
only a bounded number of partners per book in its fixed-score row.
For primitive books every prime in the true \(\Delta_B\) is a
unit on the roots. Thus (2) is available if \(K_\gamma\) is the
full proper primitive strict single-score envelope; a restricted
label envelope is not enough for this unrestricted statement.

Put
\[
 Z_A=K_\gamma T^\beta A^{-\gamma}+T A^{-2/3}.
\]
The mixed consequence is
\[
 \sum_{\substack{\Delta\ne0\\ \Delta_B\ge A}}
       r_T(\Delta)B(\Delta)
 \ \lesssim\
  Z_A^{1/2}\left(DU+U^{8/3}D^{4/3}/A+U^3D^{1/3}\right)^{1/2}. \tag{3}
\]
In particular, at \(A=D=T^\nu,\ \nu\ge.75\), the upper is
\[
 \lesssim K_\gamma^{1/2}T^{(1+\beta-\gamma\nu)/2}
                    +T^{1-\nu/3}.
\]
For example \(\beta=.7498,\gamma=.334,\nu=.75\) gives
\(K_\gamma^{1/2}T^{.74965}+T^{.75}\).
This is a bound for the paired differences of two **score words**
against a literal root difference, not for \(r_T(dk)\).

## 1. A local two-score lemma

In an interval of length \(J\), the number of pairs
\(m,m'\) of fixed nonzero difference whose two smooth parts
are at least \(L\) is \(\lesssim J^{1/3}+J/L\).
(The interval condition can be on just one endpoint.)
Choose genuine smooth marks \(\ell_1,\ell_2\in[L,yL]\) on
the endpoints. Their gcd \(e\) divides the prescribed nonzero
difference, so has divisor-many possibilities. If their lcm is
at least \(J\), retain enough actual prime factors of the coprime
residual marks \(\ell_i/e\) to make the new lcm at least \(J\)
and at most \(yJ\), unless \(e\ge J\) already. The new residual
product is smooth and has at most \(\lesssim (J/e)^{1/3}\)
choices, with divisor-many ordered factorizations, and the CRT
gives \(O(1)\) lifts. If the full lcm is below \(J\), the number of
mark pairs for fixed \(e\) is \(\lesssim(L/e)^{2/3}\) and the
number of lifts is \(O(Je/L^2)\); their product is
\(\lesssim J/L\), since \(e\le yL\).
This proves the lemma with the stated allowance for subpowers.

## 2. The true homogeneous score lattice

For each \(\Delta\) in (1), fix one genuine smooth
\(a\in[A,yA]\) dividing \(\Delta\), by greedy factorization.
Use this same mark on every ordered score pair at that
\(\Delta\). Enlarging to all admissible choices of \(a\) is
permitted only in first-moment counts below. Set
\[
 g=(a,d_1,d_2),\quad a'=a/g,\quad \alpha_i=d_i/g.
\]
The roughness of \(k_1,k_2\) makes them units at every prime
of \(a\). The congruence
\(\alpha_1k_1\equiv\alpha_2k_2\pmod{a'}\) implies
\((\alpha_i,a')=1\) for both \(i\): at a prime of \(a'\) at
least one \(\alpha_i\) is a unit by the definition of \(g\),
and then the other is as well. Thus
\[
 \Lambda=\{(v_1,v_2)\in\mathbb Z^2:
       \alpha_1v_1\equiv\alpha_2v_2\pmod{a'}\}
\]
has determinant \(a'\).
Separate the words by the rank of the vectors of \(\Lambda\)
in \([-U,U]^2\). Rank zero supplies no words. Rank two implies
\(a'\ll U^2\), and supplies \(O(U^2/a')\) points. To see this
elementarily, extend a shortest primitive lattice vector of length
\(s\ll U\) to a lattice basis; parallel lines are spaced at
distance \(a'/s\). An independent short vector gives \(a'/s\ll U\).
There are \(O(Us/a')\) lines through the box and \(O(U/s)\)
points on each.

In rank one there is a unique positive primitive integer ray
\((b_1,b_2)\) used by the words, and
\((k_1,k_2)=t(b_1,b_2)\), with \(b_1,b_2,t\) rough.
Dividing the congruence by \(t\) is legitimate because \(t\)
is a unit modulo \(a'\). In particular the primitive pair
itself belongs to the lattice and both its coordinates are
units modulo \(a'\).
Use dyads \(G\le g<2G\), \(R\le\max(b_1,b_2)<2R\).
All allocations to these and to the two ranks are made on
actual words.

## 3. Rank one: short rays

First take \(16GR^2\le A\). For fixed actual \(a,g,d_1\), split
\(\alpha_2=c z\) with a genuine smooth divisor \(z\) at
scale \(a'/R^2\), chosen below \(a'/(8R^2)\), up to a
factor \(y\) in the lower bound. This is by greedy
multiplication, stopping just before the cutoff; if the cutoff
is below the first available prime take \(z=1\).
If the whole \(\alpha_2\) lies below the cutoff we may take
\(z=\alpha_2\), \(c=1\). In all cases
\[
 c\ \lesssim\ D R^2/A,\qquad z\,(2R)^2<a'.
\]
In the first bound the meaning is an \(X^{o(1)}\) height factor.
Also \(DR^2/A\ge1\) since \(A\le D\).

For a fixed \(c\), two possible completions
\((z,b_1,b_2)\), \((z',b_1',b_2')\) have
\[
 c z b_2\equiv\alpha_1 b_1,\qquad c z' b_2'\equiv\alpha_1 b_1'
                                                  \pmod{a'}.
\]
Cancel the unit \(c\) and cross-multiply to obtain
\(z b_2 b_1'\equiv z' b_2' b_1\pmod{a'}\).
Both positive products are strictly below \(a'\), so this
is literal equality. Their complete smooth parts are precisely
\(z\) and \(z'\), since all the \(b\)'s are rough. Hence
\(z=z'\); primitivity of the two rays then gives \(b=b'\).
There is at most one completion for each \(c\).

Counting \(a,d_1\) at fixed \(g\) and then \(c\) bounds
the number of triples together with rays by
\[
 \lesssim (A/g)^{1/3}(D/g)^{1/3}(DR^2/A)^{1/3}
         =D^{2/3} R^{2/3}g^{-2/3}.
\]
Each ray has at most \(O(U/R)\) multiples, and the sum of
\(g^{-2/3}\) over smooth \(g\) is subpower. Thus the first
moment in this short-ray \(R\)-bin, including all actual
\(G\)'s in the small range, is
\[
                         \lesssim U D^{2/3}R^{-1/3}.          \tag{4}
\]
For fixed nonzero \(\Delta\), \(g,t\) are divisors of
\(|\Delta|\), with \(\Delta/(gt)=\alpha_1 b_1-\alpha_2 b_2\).
The two new scores have labels \(\asymp D/g\) up to the subpower band factor and height
\(\ll yDR/g\). The local lemma with \(L=D/g\) gives
\(\lesssim(DR/g)^{1/3}+R\lesssim(DR)^{1/3}\) possibilities,
using \(R^2\ll D/g\). Score multiplicities are divisor-many.
Multiplying this pointwise bound by (4) gives a shell-gated
second moment \(\lesssim DU\) for the \(R\)-bin.

## 4. Rank one: larger rays

If \(16GR^2>A\), there is still at most one primitive ray
per triple of labels in rank one. At fixed \(g\) the trivial
label count is \(\lesssim A^{1/3}D^{2/3}g^{-1}\).
Summing smooth \(g\) in the dyad and multiplying by \(U/R\)
gives a first moment
\[
                     \lesssim (U/R)A^{1/3}D^{2/3}G^{-2/3}.
\]
For a fixed nonzero gap the local shifted-score lemma, again
after dividing \(gt\), gives the pointwise bound
\(\lesssim (DR/G)^{1/3}+R\), with no absorption of the
second term needed. The resulting second moment is
\[
 \lesssim UD A^{1/3}G^{-1}R^{-2/3}
              +U A^{1/3}D^{2/3}G^{-2/3}\lesssim UD.
\]
For the first term use \(GR^2\gg A\), and for the second
use \(A\le D\). This treatment is necessary: large \(g\)
does not in itself put the actual short score lattice in rank two.

## 5. Rank two and the root correlation

One extra divisor must be kept here. Write
\(b=(\alpha_1,\alpha_2)\sim H\) in dyadic intervals.
In general \(gb=(d_1,d_2)\) can strictly exceed \(g\).
At fixed \(g,b\), the label count is
\(\lesssim (A/g)^{1/3}(D/(gb))^{2/3}\): use the true
smooth quotients \(a/g,d_1/(gb),d_2/(gb)\).
Multiplying by \(O(U^2g/A)\) and summing the smooth \(g,b\)
on the \(G,H\) dyads gives first moment
\[
                      \lesssim U^2(D/A)^{2/3}G^{1/3}H^{-1/3}.
\]
For a fixed nonzero \(\Delta\), \(gb\mid\Delta\) so each of
\(g,b\) has divisor-many choices. The linear equation in
\(k_1,k_2\) has primitive step sizes
\(d_2/(gb),d_1/(gb)\), hence at most \(O(1+Ugb/D)\)
solutions at fixed \(d_1,d_2\). The pointwise bound on that
\(G,H\) dyad is
\(\lesssim(D/(GH))^{2/3}(1+UGH/D)\).
In the long-progression term the factor \(H^{1/3}\)
cancels the first moment's \(H^{-1/3}\) exactly. Thus the
second moment on this dyad is at most
\[
  \lesssim U^2D^{4/3}A^{-2/3}G^{-1/3}H^{-1}
               +U^3D^{1/3}A^{-2/3}G^{2/3}
  \lesssim U^{8/3}D^{4/3}/A+U^3D^{1/3}.
\]
Here \(G\gg A/U^2\) by rank two, \(G\le yA\), and \(H\ge1\).
There are subpower-many dyadic bins. Adding them inside
the square and using Cauchy proves (1).

For the root bound, first take primitive books at height
\(L\), with gate \(h_B\ge B_0\ge1\). On high rows, proper
comparisons take a fixed fraction of the squared mass;
on bounded rows, the trivial number of potential scores
is \(\lesssim L B_0^{-2/3}\) by marking a smooth divisor
at \(B_0\) and counting its ordinary multiples. Thus the
gated square is \(\lesssim K_\gamma L^\beta B_0^{-\gamma}
+ L B_0^{-2/3}\).
In the full root stock split by the actual smooth pair gcd
\(m\mid h\), square by the divisor bound, and peel \(m\).
The reduced stock has height \(T/m\), with gate
\(B_0=\max(1,A/m)\) since \(h_B=m(h/m)_B\).
Sum \(m\le A\) using the smooth reciprocal sums at exponents
\(\beta-\gamma>1/3\) and \(1/3\); sum \(m>A\) using the
smooth-count tails at \(\beta\) and \(1\).
This gives \(\sum_{h\ne0,\ h_B\ge A}r_T(h)^2\lesssim Z_A\).
Cauchy with (1) proves (3).

## 6. The whole signed stock, including unequal bands

There is a full-stock version of (1). For
\(1\le A\le D\le T\), let
\[
       \mathcal B_D=\{m:0<|m|\le T,\ m_B\ge D\},\qquad
       B_D(\Delta)=\#\{m_1-m_2=\Delta:m_i\in\mathcal B_D\}.
\]
Then
\[
 \boxed{\quad
 \sum_{\substack{\Delta\ne0\\\Delta_B\ge A}} B_D(\Delta)^2
 \ \lesssim\ T+\frac{T^{8/3}}{A D^{4/3}}+
                          \frac{T^3}{D^{8/3}} .
 \quad}                                                     \tag{5}
\]
In particular, (3) holds for the full signed stock with this
new right side in place of the score-pair factor under the
square root. For \(A=D=T^\nu,\nu\ge3/4\) the bound in (5)
is \(\lesssim T\). It is important not to use a prefix mark
as the whole smooth part. This can leave a non-rough quotient,
and a Cauchy sum over *ungated* differences would not have
the same saving.

**Proof.** Split the nonzero scores uniquely into
\(m_i=\sigma_i d_i k_i\), where \(\sigma_i=\pm1\),
\(d_i=(m_i)_B\) is the entire smooth part, and \(k_i\ge1\)
is rough. Work within fixed signs and dyads \(D_i\le d_i<2D_i\),
\(D_i\ge D\), interchanging the two roles and negating the
difference if needed so that \(D_1\le D_2\). Write
\(P=D_1D_2\), \(U_i=T/D_i\); thus \(k_i\le U_i\).
Dyad counting starts at \(D\).

Section 1 holds for signed nonzero scores with thresholds
\(1\le L_1\le L_2\), with the bound replaced by
\[
                    \lesssim J^{1/3}+J/(L_1^{1/3}L_2^{2/3}).
\]
Indeed only the short-lcm case changes: there are
\(\lesssim(L_1L_2/e^2)^{1/3}\) mark pairs at fixed gcd \(e\),
each with \(O(Je/(L_1L_2))\) lifts, and \(e\le yL_1\).
This also follows from the [collective CRT count](polylog-friable-energy-shifted-shells.md).

Use \(a,g,a',\alpha_i\) as before and the congruence
\(\sigma_1\alpha_1 k_1\equiv \sigma_2\alpha_2 k_2\bmod a'\).
For the rank split, use the rectangle
\([-U_1,U_1]\times[-U_2,U_2]\). Rank two implies
\(a'\ll U_1U_2\), and supplies \(O(U_1U_2/a')\) points:
scale the rectangle to the unit square and use Section 2 with
new lattice determinant \(a'/(U_1U_2)\). In rank one, write
\((k_1,k_2)=t(b_1,b_2)\) as before and take
\(M\le\max(D_1b_1,D_2b_2)<2M\); start \(M\) at \(D_2\).
Thus \(t\le T/M\).

*Short rays.* If \(16GM^2\le AP\), split \(\alpha_2=c z\)
as in Section 3 but with cutoff \(a'P/(8M^2)>1\).
This gives
\[
      c\ \lesssim\ M^2/(AD_1),\qquad z\,(4M^2/P)<a',
\]
since \(M\ge D_2\ge D_1\ge A\). The signs cancel in the
cross-multiplication, and the positive products \(zb_2 b_1'\),
\(z'b_2'b_1\) are still below \(a'\). The same roughness
argument gives at most one completion per \(a,g,d_1,c\).
The number of triples together with rays at fixed \(g\) is
\[
 \lesssim (A/g)^{1/3}(D_1/g)^{1/3}(M^2/(AD_1))^{1/3}
         =M^{2/3} g^{-2/3}.
\]
Thus the first moment is \(\lesssim TM^{-1/3}\). At fixed
nonzero difference, peel \(gt\) as before. The two new scores
have smooth parts \(\asymp D_i/g\) and height \(O(M/g)\).
The unequal-threshold local lemma bounds the pointwise count by
\[
                 \lesssim (M/g)^{1/3}+M/(D_1^{1/3}D_2^{2/3})
                 \lesssim M^{1/3}
\]
since \(M^2\ll AP\le D_1D_2^2\). This gives a second moment
\(\lesssim T\) for the bin.

*Larger rays.* If \(16GM^2>AP\), the trivial label count
at fixed \(g\) is \(\lesssim (AP)^{1/3}g^{-1}\). Summing
smooth \(g\) in the dyad and multiplying by \(T/M\) gives
a first moment \(\lesssim(T/M)(AP)^{1/3}G^{-2/3}\).
Using the unequal-threshold local bound without dropping its
second term gives a second moment
\[
 \lesssim T(AP)^{1/3}G^{-1}M^{-2/3}
              +T(A/D_2)^{1/3}G^{-2/3}\lesssim T,
\]
by \(GM^2\gg AP\) and \(A\le D_2\).

*Rank two.* At fixed \(g,b\) of Section 5 the label count is
\(\lesssim (A/g)^{1/3}(P/(gb)^2)^{1/3}\). Multiply by
\(O(U_1U_2 g/A)\) and sum smooth \(g,b\) on the \(G,H\)
dyads for first moment
\(\lesssim T^2(AP)^{-2/3}G^{1/3}H^{-1/3}\).
Again \(gb\mid\Delta\); the absolute primitive step sizes in
the linear equation are \(d_2/(gb),d_1/(gb)\), giving at most
\(O(1+Tgb/P)\) solutions at fixed \(d_1,d_2\). The pointwise
bound is \(\lesssim(P/(GH)^2)^{1/3}(1+TGH/P)\).
Hence the second moment is
\[
  \lesssim T^2 P^{-1/3}A^{-2/3}G^{-1/3}H^{-1}
               +T^3 P^{-4/3}A^{-2/3}G^{2/3}
  \lesssim T^{8/3}P^{-2/3}/A+T^3P^{-4/3}.
\]
Here \(G\gg AP/T^2\) by rank two, \(G\le yA\), and \(H\ge1\).
Since \(P\ge D^2\), summing the bins inside the square by
Cauchy proves (5).

### A literal four-root interpretation

For smooth \(x_i\le T\) satisfying \(x_1+x_2=x_3+x_4\),
put \(h=x_1-x_3\), \(m_1=x_1-x_2\), \(m_2=x_3-x_4\).
Then \(m_1-m_2=2h\). When \(h\ne0,\ h_B\ge A\) and both
\(m_i\in\mathcal B_D\), the word is recovered from the root
pair \(x_1,x_3\) and score pair \(m_1,m_2\). That sector is
bounded by \(\sum_{h\ne0,\ h_B\ge A}r_T(h)B_D(2h)\), to which
(5) applies since \((2h)_B\ge h_B\). This only interprets the
mixed bound. For this sector one can also discard the \(m_i\)
restrictions and use \(\sum_{h\ne0,\ h_B\ge A}r_T(h)^2\);
the mixed bound need not be better. Neither route is an estimate
for the energy with no smooth-part thresholds.

## Scope and limitations

The prime-prefix argument needs actual rough \(k\), not a
smooth/ordinary proxy or the full interval of all \(k\).
The paired sum in (3) preserves the exact common nonzero
difference and its smooth shell. It does not bound the
original one-score pairing, transfer that pairing to a
shell-gated mixed moment, or bound \(K_\gamma\).
For \(A\ll D\), or for small \(\nu\), keep the two explicit
rank-two terms of (1); replacing them by \(T\) is not valid
throughout the medium band. No assertion at \(\Delta=0\)
is made. The elementary full-root substitute for \(Z_A\)
is too large to give the critical exponent without the
primitive comparison envelope.

Finite exact replay:

    python3 -B experiments/polylog_friable_rough_ray_shell.py
