# A03 checkpoint 8 — same-level centered fibres improve from n^4 to n^3

## CLAIM

PROVED.

For an ordered same-sign root pair U=(x,w), define

T(U)=P(x)+P(w),
Phi(U)=phi(x)+phi(w),
phi(u)=3a u^2+2b u.

Let A(tau,xi) count pair-pairs (U_0,U_1) with

T(U_1)-T(U_0)=tau,
Phi(U_1)-Phi(U_0)=xi.

For tau!=0 and xi!=0,

A(tau,xi) << M^eta n.

The four-distinct part is exactly a fixed nonzero cubic level with one fixed
linear ordinary/square label, so it follows from
notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md.
Cross-pair repeated-root patterns cost the same scale by the factorization
of the nonzero quadratic-potential difference.

The entire tau=0 same-level record-pair sector is only M^eta n^4, because
outer and inner pair cubic sums must each collide and the binary cubic
fourth moment is M^eta n^2.

Checkpoint 4 gives, for every xi,

sum_tau A(tau,xi) << M^eta n^2.

For two records on the same exact scalar level, outer and inner cubic pair
shifts are the same tau, while checkpoint 6 gives

W_square=-xi zeta.

Fix W!=0 and remove tau=0. Summing over the divisor-many factorizations
xi zeta=-W,

N_same^*(W)
<= sum_{xi zeta=-W} sum_{tau!=0} A(tau,xi)A(tau,zeta)
<< M^eta n^3.

Thus

boxed:
fixed nonzero centered W fibre = M^eta n^3

on the nondegenerate same-level family.

The two discarded sectors

W=0 or tau=0

have total mass only M^eta n^4.

## IMPROVED ENERGY AND SUPPORT

For any same-level record-pair mass T_same above n^5,

sum_W N_same(W)^2
<< M^eta n^3 T_same.

After the fourth-scale exceptional deletion,

# supp(W_square)
>> M^(-eta) T_same/n^3.

Therefore:

- for a full hypothetical scalar excess T>=n^(5+delta),

  #supp(W_square) >= n^(2+delta-o(1));

- for the retained marked heavy pair mass
  >=n^(5+delta/2-o(1)),

  #supp_marked(W_square) >= n^(2+delta/2-o(1)).

This gains one complete power of n over checkpoint 4.

## IMPACT

The exact centered support on the marked heavy branch is now larger by a
fixed power than one genuine first-prime residue space p~n^(2-o(1)).

Checkpoint 7 simultaneously shows that almost the entire first-prime band is
active on an actual upper dyadic band.

The remaining problem is therefore no longer whether centered values are
numerous enough. They are. The live issue is whether their residues can
correlate with the real first-prime colors strongly enough to avoid the
cross-prime energy bounds.

## FILE

Full proof:
- notes/a03-third-scale-centered-fibre.md

## NEXT

Audit the genuine colored residue energy of W modulo the attached first
prime. A contradiction would follow from any upper strong enough to beat the
Cauchy lower on the marked same-level same-prime pair mass.

If that upper fails, classify the obstruction as a high multiplicative
energy configuration of the quadratic-potential differences
Delta A and Delta B inside the prime-colored scalar-level graphs.
